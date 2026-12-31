# HomeKit and Google Home

You can arm and disarm RUBISE from the Apple Home and Google Home apps, or by
voice: "Hey Google, arm the alarm".

You connect them through Home Assistant's own HomeKit or Google integration. In
RUBISE you only choose when a PIN is needed.

## How it works

RUBISE creates one alarm entity in Home Assistant:

`alarm_control_panel.home_alarm`

Home Assistant can share entities with other platforms:

- **Apple Home** through Home Assistant's **HomeKit Bridge** integration;
- **Google Home** through **Home Assistant Cloud** (Nabu Casa) or the
  **Google Assistant** integration.

Share the alarm entity, and it appears in those apps. Every command from them
still goes through RUBISE, with the same PIN checks, lockout, SOS and
history as anywhere else.

## Choose the PIN policy

In the RUBISE panel, open **System → Activity & Saving → External Platforms**.
It shows the **Alarm entity**, whether a **Code required for arming** applies,
and the **Enabled modes**. Choose the **External platform PIN policy**:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="images/manual/system-external-dark.webp">
  <img src="images/manual/system-external-light.webp" width="760" alt="External Platforms in the System tab, set to Arm without PIN, disarm with PIN.">
</picture>

| Policy | Arming | Disarming | When to use |
| --- | --- | --- | --- |
| **Arm without PIN, disarm with PIN** | No PIN | PIN | The default. Easy to arm by voice; nobody can disarm without the PIN. |
| **Always require PIN** | PIN | PIN | Stricter, if you don't want anyone arming by voice. |
| **Allow arm and disarm without PIN** | No PIN | No PIN | Unsafe: anyone who can talk to your speaker could disarm. Only for a fully trusted home. Changing to it needs the admin PIN. |

The PIN is any valid RUBISE user PIN. It's checked like any other: a wrong
PIN counts towards the lockout.

## Apple Home

1. In Home Assistant, add the **HomeKit Bridge** integration, or edit the one
   you have, and include `alarm_control_panel.home_alarm`.
2. Pair the bridge in the Apple Home app if you haven't yet.
3. For disarming, Apple Home sends a code that you set in Home Assistant. In
   YAML it looks like this:

```yaml
homekit:
  - name: RUBISE Home Alarm
    filter:
      include_entities:
        - alarm_control_panel.home_alarm
    entity_config:
      alarm_control_panel.home_alarm:
        code: "0012"
```

The `code` must be a valid RUBISE user PIN. Always put PINs in quotes in
YAML, so leading zeros are kept. Remember the [safety rule](safety-and-security.md#pins-and-lockout):
this stores a PIN in your configuration, so use a PIN for a person who
should be able to disarm, and keep the file private.

## Google Home

1. Share `alarm_control_panel.home_alarm` with Google, either in
   **Home Assistant Cloud → Google Assistant** or the **Google Assistant**
   integration.
2. Google asks for a PIN to disarm (a "secure device"). Set it with
   `secure_devices_pin`, or say it when Google asks.

```yaml
google_assistant:
  project_id: YOUR_PROJECT_ID
  service_account: !include SERVICE_ACCOUNT.json
  report_state: true
  expose_by_default: false
  secure_devices_pin: "0012"
  entity_config:
    alarm_control_panel.home_alarm:
      expose: true
      room: Home
```

With Home Assistant Cloud:

```yaml
cloud:
  google_actions:
    filter:
      include_entities:
        - alarm_control_panel.home_alarm
```

The exact voice phrases and which arm modes Google supports depend on Google
and Home Assistant.

## Technical details

- The policy is stored as `arm_without_pin` (default), `always_require_pin`
  or `no_pin_required`.
- It sets the entity's attributes that these bridges read: `code_format` is
  `number` (none with `no_pin_required`), and `code_arm_required` is true
  only with `always_require_pin`.
- The policy applies to every call to the alarm entity, not just HomeKit and
  Google; see [Safety and security](safety-and-security.md#the-external-platforms-pin-policy-covers-everything).
- The arm modes offered are the enabled RUBISE modes: home, away, night,
  vacation and custom bypass.

## What these apps show

- The standard alarm states, including **arming** while the exit delay runs.
- Only the arm modes you turned on in [Modes](panels/modes.md).
- A number pad for the code when a PIN is needed.

They show less than RUBISE does:

- your own mode names and translations may not appear;
- some RUBISE modes may not be available on a platform;
- the entry countdown shows with less detail;
- when arming fails, the reason may be less clear;
- after you turn modes on or off, they may need a resync, reload or re-pair.

## Troubleshooting

**The alarm doesn't appear in the app**

- Check that `alarm_control_panel.home_alarm` exists in Home Assistant.
- Check that it's included in HomeKit Bridge or shared with Google.
- Reload the bridge or integration after changing what's shared.

**The PIN is refused**

- Check it belongs to an enabled RUBISE user.
- Check it's in quotes in YAML.
- Check that the HomeKit `code` or Google `secure_devices_pin` matches it.
- Check whether RUBISE is in a PIN lockout after earlier wrong tries.

**A mode is missing**

- Check the mode is turned on in RUBISE.
- Resync HomeKit Bridge or Google after turning modes on or off.

**Arming works but disarming fails**

- With the default policy, arming needs no PIN but disarming does. Give the
  PIN, or check the policy in **External Platforms**.

**Google says the device needs a PIN**

- Google asks for a PIN before it disarms. Set `secure_devices_pin` to a valid,
  quoted RUBISE user PIN, or say the PIN when asked.

## Related

- [System → External Platforms](panels/system.md#external-platforms)
- [Use RUBISE in automations](automations.md)
- [Safety and security](safety-and-security.md)
