# Devices

In the Devices tab you connect sensors, phones, sirens and cameras from Home
Assistant to RUBISE.

After that you manage each one in another tab. You add a door contact here, for
example, then put it in a zone in [Zones](zones.md) and check it in
[Sensors](sensors.md).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/tab-devices-dark.webp">
  <img src="../images/manual/tab-devices-light.webp" width="760" alt="The Devices tab on Notification Devices: five targets, all enabled and available, with Add target, and the App registrations section.">
</picture>

## Devices or Sensors?

- **Devices → Alarm Sensors** lists every suitable Home Assistant entity,
  connected or not. Use it to add one.
- **[Sensors](sensors.md)** lists only what RUBISE already uses. Use it to
  check, test and change them, and to add sensors that don't come from a
  Home Assistant entity (MQTT, 433 MHz, custom).

## The views

| View | Connects | Then manage it in |
| --- | --- | --- |
| **Notification Devices** | Phones, browsers, notify services and event outputs that receive alerts. Opens first. | [Notifications](notifications.md) |
| **Alarm Sensors** | Home Assistant `binary_sensor` entities: doors, windows, motion, smoke, leak, gas, tamper. | [Sensors](sensors.md) |
| **Cameras** | Camera detections, such as person or motion, as alarm inputs. | [Sensors](sensors.md) and [Sensor Alerts](sensor-alerts.md) |
| **Alarm Actions** | Lights, switches, sirens, scripts, scenes, locks and covers that recipes can control. | [Recipes](recipes.md) |
| **Event Sources** | Home Assistant events, such as a button press or doorbell, turned into sensor reports. | [Sensors](sensors.md) |
| **Lifecycle** | Remove, restore or forget connected items. | — |

Refresh reads Home Assistant again. Discovery never takes a device over from
the integration that owns it.

## Common tasks

### Add a door or motion sensor

1. In Home Assistant, check that the entity changes between `off` and `on`.
2. Open **Alarm Sensors**, find the entity and select **Add as alarm sensor**.
   A long list has a search box at the top.
3. Choose **Create new sensor**, or link the entity to an existing sensor.
   Check the name and type.
4. Choose what it should protect: a zone, **Notify me any time**, or **No
   zone**. The suggestion comes from the sensor's type and name. Sensors that
   warn about the house rather than a burglar, such as a leak or a freezer
   that's too warm, get **Notify me any time**. The line under each choice
   shows what it does in each arm mode.
5. Select **Add sensor**, then check it in [Sensors](sensors.md).

**Advanced** holds the sensor ID and the **Active states**: the values that
mean open or detected. Almost every binary sensor uses `on`.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/sensor-bind-dark.webp">
  <img src="../images/manual/sensor-bind-light.webp" width="760" alt="The Add as alarm sensor dialog for Front door: display name, sensor type Door, and what it should protect, with the Entrance zone suggested.">
</picture>

Add each physical sensor only once. **Hide** takes an entity you don't need off
this list; you can restore it under **Removed devices**.

Recognized types include door, window, garage door, opening, motion,
occupancy, smoke, moisture, gas, carbon monoxide, vibration, tamper, sound,
problem, safety and battery. Other binary sensors are listed too, for you to
decide. The type is only a label and says nothing about how reliable a device
is.

Sensors created by RUBISE itself, such as RF Bridge mirrors, are kept in
collapsed sections. Don't add them back as alarm sensors. That would record
every report twice.

### Use a number or text sensor

Numeric and text sensors can't be alarm inputs directly. Turn them into a
binary sensor in Home Assistant first, with the
[Threshold helper](https://www.home-assistant.io/integrations/threshold/) or a
[template](https://www.home-assistant.io/integrations/template/):

```yaml
template:
  - binary_sensor:
      - name: "Freezer Too Warm"
        unique_id: freezer_too_warm
        device_class: problem
        state: >
          {{ states('sensor.freezer_temperature') | float(0) > -10 }}
```

### Connect a phone

The RUBISE app registers itself when you sign in on the phone. An Alarm Panel
is set up on the tablet itself with a RUBISE administrator's PIN or app
password, and needs nothing here. **App registrations** at the top of Notification Devices lists every RUBISE app
installation:

1. Open the pending registration and choose **Configure**.
2. Assign the RUBISE user, choose the usage (Personal, Alarm Panel or
   Notification Only) and the delivery settings.
3. Select **Save and verify**. The phone continues by itself.

If several registrations have similar names, match the short Registration ID
shown on the phone. **Rename** gives a registration a clearer name.

On a Personal phone, **SOS button** puts an SOS button in the app. Pressing and
holding it raises an emergency with no PIN. It stays hidden until SOS / Duress
is turned on; see [SOS / Duress](sos.md).

If a phone reconnects with a different Home Assistant account, RUBISE doesn't
hand anything over. The registration shows the change. **Approve account
change** removes the old assignment and keys, and the new account must finish
setup before it can do anything. **Reject request** refuses the change. If you
didn't expect the change, revoke the registration.

- **Disable** pauses a phone and keeps its settings.
- **Revoke** removes it from RUBISE for good. It does not remove the phone
  from Home Assistant's Mobile App integration. Revoked phones move to
  **Advanced · Registration history**, which is cleared after **Revoked record
  retention (days)**.
- Installing the app again can leave the phone's old registration behind.
  RUBISE keeps sending alarms to both, and Home Assistant shows a notice that
  the phone may have an old registration. If they are the same phone, revoke
  the older one.
- A phone that hasn't contacted RUBISE for **Inactive registration expiry
  (days)** is revoked automatically. Time while Home Assistant is off doesn't
  count.

Home Assistant Companion App phones, browsers (HTML5 push) and other notify
services are listed below App registrations. Enable one, then select **Test**,
choose a severity and send. Then add it to a group in
[Notifications](notifications.md). Connecting a device doesn't add it to any
rule by itself.

**Event output** fires a Home Assistant event instead of sending a message, so
your own automation can deliver it. Never put PINs, tags or passwords in its
event data.

### Add a camera

RUBISE uses a camera's detections, such as person or motion. It doesn't
record video or attach images to notifications.

1. Add the camera to Home Assistant with its own integration, such as ONVIF or
   a vendor integration. Check that its detection entities change when someone
   walks past.
2. In **Cameras**, select **Discover cameras** or **Add camera source** and add
   it. RUBISE creates one camera sensor with all its
   detection channels. Nothing is routed yet.
3. Turn on **Alarm trigger** for the channel that should trigger the alarm.
   Person detection usually suits this. Put the camera sensor in a zone.
4. Turn on **Sensor Alerts** for channels that should only notify, such as
   generic motion.
5. Use **Test detections** to watch channels arrive. Check a real person
   event and a motion event separately.

If two channels need different zones, use **Separate sensor** in Sensors. A
camera that only provides video, with no detection entity, can't trigger the
alarm. A channel *named* Person doesn't prove person events arrive: walk past
and check first.

**Open camera** shows the live view through Home Assistant. **Take snapshot**
fetches a still for setup; RUBISE doesn't save it. RUBISE stores only the
camera's identity, the detection type, the time and the alarm context. It never
records video, audio or faces.

**Direct ONVIF** is for a local camera that isn't in Home Assistant's ONVIF
integration. Discover it or enter its IP address and port, test the login,
then review its profiles and topics. Its topics start as diagnostics only:
watch the real topic arrive before turning a Person channel into an alarm
trigger. A camera already in Home Assistant's ONVIF integration should use that
instead. If the camera page or the Overview says the camera's clock is wrong,
set the camera's date and time: RUBISE ignores detections it can't date.

Phones running the RUBISE app can view managed cameras under **Tools →
Cameras**. **Mobile access** decides which RUBISE users may.

### Add a siren, light or other action

Open **Alarm Actions**, find the entity and register it. RUBISE shows the
actions that entity supports, such as on, off, toggle, run, lock or unlock.
Registered actions can be used in [Recipes](recipes.md).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/alarm-actions-dark.webp">
  <img src="../images/manual/alarm-actions-light.webp" width="760" alt="Registered action targets: a hallway light, a hallway siren and a porch light, each with Test, Use in Recipes and Remove.">
</picture>

> [!WARNING]
> **Test** performs the real action. Use a harmless state, warn the household,
> and don't test unlock, sirens or scripts without a plan. Unlock and siren
> actions ask for confirmation.

### Turn a Home Assistant event into sensor reports

In **Event Sources**, choose an `event.*` entity, such as a button or doorbell,
and say whether it reports for a new sensor or one you already have. For a
device that fires a bus event without an entity, use
[External Event Normalization](sensors.md#turn-a-home-assistant-event-into-sensor-reports)
in Sensors.

### Remove something

In **Lifecycle**, find the item under **Active** and select **Exclude**. RUBISE
first shows what depends on it, then takes it out and stops discovery from
adding it back. Under **Excluded**, **Restore** returns it, disabled, and puts a
sensor back in every zone and mode list that still exists. RUBISE lists what it could not put back before you confirm and again
afterwards. **Purge** deletes its saved settings for good. A purged item moves to
**Suppressed**, where **Forget** lets discovery find it again. Nothing in Home
Assistant is deleted.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/devices-lifecycle-dark.webp">
  <img src="../images/manual/devices-lifecycle-light.webp" width="760" alt="The Lifecycle Center on its Active list, with Disable and Exclude for each item.">
</picture>

An SOS source that uses a removed sensor cannot start an SOS until you restore
and enable the sensor. Purging the sensor deletes that source too.

ESPHome nodes and RF Bridge sensors are removed in their own tabs.

If you change an entity's ID in Home Assistant, RUBISE follows it: sensors,
alert rules, recipes, cameras, SOS sources, actions and notification targets
that used the old ID switch to the new one, and the change is listed in the
audit log. This needs RUBISE to be running at that moment. If you change an ID
while RUBISE is disabled, choose the entity again afterwards.

If you remove an entity in Home Assistant, review the sensors, zones, recipes
and notification groups that used it.

## Technical details

- **Revoked phones** are kept in the list for 30 days by default (7–365),
  then removed.
- **Event Output** recipients fire `home_alarm_notification` by default; see
  [Notifications → Technical details](notifications.md#technical-details).
- Each notification device has a **platform** setting (auto, Android, iOS,
  unknown) that decides which phone-specific options are sent.

## Help

**? Help** opens a guide for the view you are on, with examples and
troubleshooting. The Cameras view has its own guide.

## Related

- [Sensors](sensors.md), [Notifications](notifications.md),
  [Recipes](recipes.md)
- [Troubleshooting](../troubleshooting.md)
