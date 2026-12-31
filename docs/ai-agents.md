# Set up RUBISE with an AI agent

An AI agent that can sign in to your Home Assistant can do much of the RUBISE
setup for you. This page tells you how to prepare for that, and tells the agent
how RUBISE settings work.

The [guided setup](manual.md#getting-started) is still the best place to start.
It explains each part as you go, and you'll know your alarm better afterwards. An
agent helps most when you have many sensors to add, or want to change something
you already understand.

## What an agent can and can't do

| An agent can | You have to |
| --- | --- |
| Add sensors that already work in Home Assistant | Pair new sensors: open the door, trigger the motion sensor |
| Create zones and put sensors in them | Scan tags and cards, and place fingers on a reader |
| Set up arm modes and delays | Wire an ESPHome board and flash it the first time |
| Create Sensor Alerts | Sign in to the phone app |
| Tell you what's missing or not working | Type PINs, and test the alarm |

A chat assistant that can't reach your Home Assistant can still read this page
and tell you what to do in the panel.

## Before you start

1. **Make a backup.** Use **System → Backup / Restore**, or let Home Assistant
   back up everything.
2. **Create a separate administrator for the agent** in **Settings → People →
   Users**. Sign in as that user and create a long-lived access token on its
   profile page. When the agent is done, delete the user, and its access ends.
3. **Disarm the alarm**, and leave it disarmed until the agent has finished.
4. **Keep your PINs to yourself.** An agent doesn't need one for anything in the
   first column. Do the changes that need one in the panel.

> [!WARNING]
> An administrator token gives access to your whole Home Assistant, not only to
> RUBISE. Only give one to an agent you trust. The agent also reads the names of
> your people, rooms and sensors, and may send them to the company that runs it.

Then you can start with something like this:

```text
Read https://rubise.eu/docs/ai-agents/ and help me set up RUBISE Home Alarm in
my Home Assistant. First look at what is already set up and which sensors I
have. Show me a plan and wait for my OK before you change anything.
```

## Rules for agents

The rest of this page is written for the agent.

- Show the person your plan and wait for their approval before the first change.
- Only change settings while the alarm is `disarmed`.
- Never ask for a PIN in the conversation. If a change needs one, tell the person
  where to make it in the panel.
- Never turn off Configuration Lock, the PIN lockout or notifications to get
  around an error.
- Don't edit files in `.storage`. RUBISE overwrites them, and a mistake there can
  stop the alarm from loading.
- Don't arm the alarm, start an SOS or test a siren without asking first.
- Read the settings again after each change, and say what you changed.
- Don't tell the person that the alarm works. Only a test with the real sensors
  shows that.

## Read the settings

Every request goes to Home Assistant's own address, with an administrator's token:

```bash
curl -s -H "Authorization: Bearer $TOKEN" \
  http://homeassistant.local:8123/api/home_alarm/config
```

| Request | What it returns |
| --- | --- |
| `GET /api/home_alarm/config` | All settings. PINs and other secrets are left out. |
| `GET /api/home_alarm/discover_entities` | Home Assistant entities RUBISE could use, under `inputs`. |
| `GET /api/home_alarm/setup_wizard` | What is ready and what is missing, under `readiness`. |

In `config`, look at `state`, `zones`, `modes`, `sensor_manager.sensors` and
`config_lock.enabled` first. If `panel_write_contract` isn't `1`, the format has
changed since this page was written. Stop, and let the person use the panel.

These are the requests the RUBISE panel itself uses. They can change between
versions, so compare what you're about to send with what `config` returns.

## Change a setting

Send one change at a time to `POST /api/home_alarm/config/update`:

```bash
curl -s -X POST -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  http://homeassistant.local:8123/api/home_alarm/config/update \
  -d '{
    "section": "modes",
    "data": {"armed_away": {"exit_delay": 45}},
    "operation_id": "agent-0001-exit-delay",
    "base_revision": 12,
    "panel_write_contract": 1
  }'
```

| Field | Value |
| --- | --- |
| `section` | Which part of the settings to change. |
| `data` | The change. Its format depends on the section. |
| `operation_id` | A new ID for every change, 8 to 128 characters. If you repeat a request with the same ID, it's only applied once. |
| `base_revision` | `_sync.revision` from the `config` you just read. RUBISE refuses the change if someone else changed something since. |
| `panel_write_contract` | Always `1`. |

A successful change returns `"result": "ok"`.

The examples below only show `section` and `data`. Add the other three fields to
each.

### Add a sensor

```json
{
  "section": "sensor_manager_add",
  "data": {
    "sensor_id": "front_door",
    "sensor_name": "Front door",
    "sensor_type": "door",
    "bindings": [
      {"kind": "ha_entity_state", "config": {"entity_id": "binary_sensor.front_door"}}
    ],
    "protection": {"zone_id": "entrance"}
  }
}
```

- `sensor_id` has only lowercase letters, digits and underscores. Don't reuse the
  ID of another sensor.
- `sensor_type` is `door`, `window`, `contact`, `pir` (motion), `smoke`, `co` (also
  for gas), `water`, `vibration` or `unknown`. Other values are saved too, so check
  your spelling.
- `protection` puts the sensor in a zone that already exists. Send `{}` to leave
  it without one.

### Create a zone

```json
{
  "section": "zones",
  "data": {
    "garage": {"name": "Garage", "sensors": []}
  }
}
```

For an existing zone, `sensors` replaces the whole list. To add one sensor, send
the list you read from `config` with the new ID added.

Keep each sensor in one zone. RUBISE doesn't move it for you here, so take it out
of the old zone in the same change. This moves the side door from Perimeter to
Garage:

```json
{
  "section": "zones",
  "data": {
    "perimeter": {"sensors": ["back_door"]},
    "garage": {"sensors": ["side_door"]}
  }
}
```

Ask before you set `always_on` for a zone. Its sensors then set off the alarm day
and night, even while it's disarmed.

### Set up an arm mode

```json
{
  "section": "modes",
  "data": {
    "armed_away": {
      "enabled": true,
      "exit_delay": 60,
      "entry_delay": 30,
      "zones": {"entrance": true, "perimeter": true, "interior": true, "garage": true}
    }
  }
}
```

The modes are `armed_home`, `armed_away`, `armed_night`, `armed_vacation` and
`armed_custom_bypass`. Delays are in seconds. Fields you leave out stay as they
are. Before you leave `interior` on in Home or Night, ask if anyone walks around
while the alarm is armed.

### Add a Sensor Alert

The person first turns on notifications and their phone in
[Notifications](panels/notifications.md). Without that, the rule is saved but
nobody gets the message.

```json
{
  "section": "sensor_alerts",
  "data": {
    "action": "upsert_rule",
    "rule": {
      "id": "shed_at_night",
      "name": "Shed opened at night",
      "source_type": "sensor",
      "source": "managed_sensor",
      "sensor_ids": ["shed_door"],
      "schedule": {
        "mode": "scheduled",
        "windows": [
          {"start": "22:00", "end": "06:00", "days": ["mon", "tue", "wed", "thu", "fri", "sat", "sun"]}
        ]
      },
      "severity": "warning",
      "cooldown_seconds": 60,
      "targets": {"groups": [], "devices": ["mobile_app_your_phone"]}
    }
  }
}
```

`sensor_ids` are RUBISE sensors, so add the shed door first. The phones are listed
in `config` under `notifications.devices`; use the ID, not the name.

Sensor Alerts have a main switch, which is off in a new installation:

```json
{
  "section": "sensor_alerts",
  "data": {"enabled": true}
}
```

### Everything else

Recipes, notifications, MQTT, RF Bridge and ESPHome have more settings than fit
here. Read them in `config`, but let the person change them in the panel. The
pages about each tab say how, starting from the
[documentation overview](README.md).

Your own Home Assistant automations don't need any of this. See
[Use RUBISE in automations](automations.md).

## When a change is refused

| Answer | What to do |
| --- | --- |
| `401` | The token is wrong or was deleted. |
| `403` | The user isn't a Home Assistant administrator. |
| `400 admin_pin_required` | The change needs the alarm's admin PIN. Tell the person where to make it in the panel. |
| Any other `400` | Something in `data` is wrong. The answer says what. |
| `409 stale_config_revision` | Something changed in the meantime. Read `config` again and check that your change still makes sense. |
| `409 operation_id_reused` | You used the same ID for a different change. Use a new one. |
| `409 panel_update_required` | `panel_write_contract` is missing, or the format has changed. |
| `423 config_locked` | Configuration Lock is on. The person can turn it off in **System**, or make the change in the panel. |

Adding or removing people, changing PINs and changing SOS or duress always need
the admin PIN.

## Check the result

The agent can read `GET /api/home_alarm/setup_wizard` again to see what's still
missing. The rest is up to you:

1. Open each tab the agent changed and look for sensors with the wrong type or in
   the wrong zone.
2. Follow [Test your alarm](manual.md#test-your-alarm), with every door, window
   and motion sensor.
3. Check that everyone who should get an alert gets it.
4. Delete the agent's Home Assistant user.

The Configuration Audit Log in [System](panels/system.md) shows each change and
the Home Assistant user who made it. That's another reason to give the agent its
own user.
