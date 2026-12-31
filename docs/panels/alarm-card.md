# Alarm Card

The Smart Alarm Card puts the alarm on a Home Assistant dashboard, so you can
arm and disarm from a browser or a wall tablet.

It has the arm and disarm buttons, a keypad, countdowns and recent activity, and
it can list open sensors if you turn that on. The **Alarm Card** tab of the
RUBISE panel installs the card and gives you templates to start from. You set up
each card in Home Assistant's dashboard editor.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/tab-alarm-card-dark.webp">
  <img src="../images/manual/tab-alarm-card-light.webp" width="760" alt="The Alarm Card tab with the card resource registered, Check resource and Copy resource URL, and the Everyday defaults: card theme, theme glow, layout, size and keypad behavior.">
</picture>

## Install the card

1. Select **Check resource**. If the card isn't registered yet, select
   **Register Smart Card resource**.
2. Refresh the page in your browser. On a phone, close the Home Assistant app
   and open it again. If you keep your dashboard resources in
   `configuration.yaml`, add the resource address there yourself instead.
3. Open a dashboard, edit it, and add the **RUBISE** card. Or paste a template
   from **Card templates**.

You can make it your main alarm card and remove Home Assistant's own alarm card
from the dashboard, or keep both side by side.

**Card templates** gives ready-made YAML to copy: **Standard dashboard card**,
**Mobile compact card**, **Tablet / wall panel card**, **Sensor monitor card**
and **Compatibility card**. In the dashboard editor, add a **Manual** card and
paste it.

To register it by hand, use **Copy resource URL** and add it under your
dashboard resources as a JavaScript module:

```yaml
url: /home_alarm_static/card/rubise-alarm-card.js?v=<version>
type: module
```

Copy the exact URL with **Copy resource URL**: the `?v=` part changes with
each RUBISE update so browsers don't keep an old copy. Automatic
registration and templates only work on the default dashboard (`lovelace`)
in UI mode; for other dashboards, or YAML-mode resources, add it by hand.
Cards and resources from before the rebrand (`custom:spike-alarm-card`)
keep working.

A minimal card:

```yaml
type: custom:rubise-alarm-card
entity: alarm_control_panel.home_alarm
```

If the card doesn't load after registering, reload the dashboard and check the
resource again before re-adding the card.

## Card settings

Set these per card in the dashboard card editor, so a hallway tablet and an
admin dashboard can look different.

Both the editor and this tab show the **Everyday** settings first: theme, theme
glow, layout, size, keypad and recent activity. The rest sit in closed sections
(**Appearance**, **Content**, **Keypad and PIN**, **SOS / Duress display**). A
section is marked **Changed** when one of its settings differs from the default.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/alarm-card-everyday-dark.webp">
  <img src="../images/manual/alarm-card-everyday-light.webp" width="760" alt="The Everyday settings: theme, glow, layout, size, keypad and recent activity.">
</picture>

| Setting | Choices |
| --- | --- |
| Layout | **Standard** for daily use, **Compact**, **Monitor** (sensors first) or **Wall panel** (large touch targets). |
| **Card size** | 100% fits normal dashboards. Go larger for tablets and wall panels. |
| **Active sensors shown** | 0 by default (hidden), up to 10. |
| **Recent activity shown** | 1 by default, 0 to hide, up to 10. |
| **Keypad behavior** | Show when needed, always show (the default) or hide. |
| **History** button | Shown only while the **Alarm History panel** sidebar entry is on ([Alarm History](history.md)); it opens that panel. |
| **PIN confirmation screen** | A protected action opens a full keypad screen before the command is sent. |
| PIN prompt | Follow the alarm's settings, always ask first, or ask only when needed. |
| **Keypad button size** and **Keypad spacing** | Tune for phones, dashboards or wall panels. |
| **Theme** | RUBISE (the default), Merlot, Blue, Noir, Red, Gold, Green or Pink. The card is white or graphite to follow light and dark mode (Merlot is parchment or deep merlot instead), and the theme colors the emblem, time, state and button icons. **Match controls to theme** uses it on the buttons and keypad too. |
| **Theme glow** | **Soft** (the default) adds a gentle fade and glow of the theme color. **Full** is more vivid. **Off** gives a plain card. |
| **Show header icon** | The RUBISE emblem in the theme color, or your own image. |
| Language | `auto` follows the RUBISE panel language. You can also set one. |
| SOS / Duress display | Whether the card shows SOS and duress incidents, an SOS button, and Acknowledge and Clear. |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/alarm-card-themes-dark.webp">
  <img src="../images/manual/alarm-card-themes-light.webp" width="760" alt="The disarmed card in the eight themes: RUBISE, Merlot, Blue, Noir, Red, Gold, Green and Pink.">
</picture>

The four layouts, in the same theme:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../images/manual/alarm-card-layouts-dark.webp">
  <img src="../images/manual/alarm-card-layouts-light.webp" width="760" alt="The disarmed card in the Standard, Compact, Monitor and Wall panel layouts.">
</picture>

The settings in this tab (**Global fallback defaults**) are the defaults for
every card. They apply only to settings a card doesn't set itself. For
different screens, set each card in the dashboard editor instead.

Custom mode names from [Modes](modes.md) appear as you wrote them. To show the
translated built-in name, use **Use translated default** in Modes.

## PINs and security

The card never checks or stores PINs. Every command goes to RUBISE, which
checks the PIN, the user's role, lockout and the alarm state. Card settings
only decide when the card asks for a PIN. They can't weaken the checks.

When you arm with a door or window open, the card asks first or arms and
warns. That depends on the **Open doors and windows** setting in
[Modes](modes.md).

## Hidden SOS gesture

A card can start an SOS with a hidden gesture: hold a corner, hold Disarm or
hold a keypad button. It is off by default. Set it up in the card editor, test
it on each screen, and make sure it can't be triggered by accident. Don't
enable it on dashboards that untrusted people can use. See
[SOS / Duress](sos.md).

## Technical details

The card's type is `custom:rubise-alarm-card`. In the card's YAML you can set
options beyond the editor's labels, for example:

| Key | Values |
| --- | --- |
| `layout` | `auto`, `compact`, `standard`, `monitor`, `wall`, `wall_panel` |
| `size` | 50–250 |
| `keypad_mode` | `auto`, `always`, `hidden` |
| `theme_glow` | `off`, `soft`, `full` |
| `pin_prompt_arm`, `pin_prompt_disarm` | `system`, `always`, `on_reject` |
| `pin_takeover_timeout` | 10–120 seconds |
| `show_history_button` | `true` / `false` |
| `show_sos_button`, `show_sos_incidents`, `show_duress_incidents`, `show_sos_acknowledge`, `show_sos_clear` | `auto` (the default: follow this tab), `true` / `false` |
| `sos_button_hold_seconds` | `auto`, 2–10 seconds |
| `hidden_action_hold_seconds` | 2–10 seconds |
| `hidden_action_gesture` | a corner (`corner_*`), `hold_disarm`, `hold_pin_button`, `disabled` |
| `unavailable_grace_seconds` | `auto`, 0–30 |
| `update_mode` | `auto`, `events`, `polling` |

Also `theme`, `language` and `icon_url`. The card's files are served from
`custom_components/home_alarm/www`.

## Related

- [Modes](modes.md): open-sensor behavior on the card.
- [SOS / Duress](sos.md): incidents on the card.
- Home Assistant's built-in alarm panel card also works with
  `alarm_control_panel.home_alarm`.
