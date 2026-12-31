# How RUBISE is tested

Before a release, 50 made-up people install RUBISE and use it. One has five Zigbee
sensors, one has 127. One forgets a window, one shares the house with somebody who
isn't an administrator, and one tries to break in.

They aren't customers. Each of them is a script that opens a real browser and does what
that person would do, in the same panel that you get. This page shows how they work, who
they are and what you know about RUBISE when all of them pass.

## What happens in a run

1. The person gets a brand-new Home Assistant with simulated sensors. Nobody shares one,
   and nothing is left from an earlier run.
2. They add RUBISE from **Settings → Devices & services**, choose a PIN and open the
   panel.
3. They do what they came for: add sensors, invite a guest, leave the house, cause an
   alarm, pull the plug.
4. After each step, the script checks the result. It doesn't trust a "Saved" on the
   screen. It reads the setting back from the server, looks at the state of the alarm, or
   looks for the message on the simulated phone.
5. At the end, almost everyone opens every tab of the panel once more, to see that it
   still works with their settings.

A person passes only if every check is right, the browser reports no script errors and the
server never answers with an internal error. Before a release, **everyone has to pass
twice in a row on the same code**. One failed check, and that person starts again.

### One run in detail: Ana

Ana has a few doors and windows, motion sensors and a smoke detector. This is most of her
run:

| Ana | What has to happen |
| --- | --- |
| Adds a door, a window, a motion sensor and a smoke detector | Each one lands in a sensible zone, and Overview counts them |
| Turns on alerts for her phone, and there is smoke in the kitchen | The alert reaches the phone, even though the alarm is off |
| Arms **Home** and walks through the hallway | Nothing |
| Opens the kitchen window | The alarm goes off, and her PIN stops it |
| Arms **Away** and comes in through the front door | She gets time to disarm |
| Arms **Away** again, and something moves in the hallway | The alarm goes off, because nobody disarms |
| Arms with the kitchen window open | The card warns her, and she can arm anyway |
| Looks in Alarm History | The window alarm is there |
| Loses the connection to the front door sensor | Overview says so |

## The 50 people

### Setting up

| Person | What it shows |
| --- | --- |
| **Ana** has ordinary door, window, motion and smoke sensors | You can go from nothing to a working alarm in the panel alone |
| **Eva** follows the guided setup and does nothing else | The setup doesn't say you're ready while there are no sensors, and with one the alarm works |
| **Rui** does what the [manual](manual.md) says and compares every name on the way | The buttons, fields and default delays in the manual are the ones in the panel |
| **Samir** installs the files that HACS downloads, and updates later | The release is complete, and an update keeps sensors, zones, people and PINs |
| **Diogo** cancels, mistypes his PIN and sends empty forms | A canceled or refused change changes nothing |
| **Gus** double-clicks everything and works in two windows | You don't get things twice, and one window can't undo the other without telling you |

### Sensors and zones

| Person | What it shows |
| --- | --- |
| **Bruno** has Zigbee2MQTT | His devices are found and sorted into zones, and still work after the MQTT broker restarts |
| **Petra** types her own MQTT topics | Sensors can use their own words and JSON, and broken messages don't set off the alarm |
| **Carla** pairs 433 MHz door sensors | Opening the door sets off the alarm, closing it doesn't, and a stranger's remote does nothing |
| **Xena** gives a wrong answer while pairing, and has a neighbor with a remote | One press turns a sensor round, and an exported sensor can be brought back |
| **Bram** replaces a broken sensor | The new one takes its place in the same zone, and a mistyped name gets a warning |
| **Ulla** keeps moving, renaming and deleting zones | Sensors stay when their zone goes, and none changes zone without a question |
| **Fritz** has 127 sensors | Every page opens within six seconds, and thirty sensors at once don't stop him from disarming |
| **Elsa** walks through the guided test | Testing sounds nothing and arms nothing, and a door counts only once it's closed again |
| **Lena** has a leak sensor and a zone that needs two sensors | A leak in an **Always on** zone sounds the alarm even when it's off, and one sensor alone isn't enough where two must agree |
| **Nils** has a camera that recognizes people, and a cat | A person sets off the alarm, the cat doesn't |

### People, PINs and tags

| Person | What it shows |
| --- | --- |
| **Quim** manages the household's PINs | Old, disabled and removed PINs stop working, and the only administrator can't be removed |
| **Julia** has a housemate who isn't an administrator | The housemate can arm and disarm with their own PIN, but can't read or change the settings |
| **Milo** has a cleaner, a plumber and a duress PIN | A visitor's PIN works only during the visit. The duress PIN looks like a normal one, and his trusted phone is told |
| **Abel** uses tags, and one gets stolen | A new tag can't disarm until he allows it, and a disabled one does nothing |
| **Vito** arms with a phone, and the phone gets stolen | A revoked phone is cut off at once and can't come back, not even with the right PIN |
| **Boris** tries to get in | Without an account he gets nowhere. With a housemate's account he can't change settings, and guessing PINs locks him out for a while |

### Arming

| Person | What it shows |
| --- | --- |
| **Rosa** sets her own delays | The times she types are the times the alarm uses |
| **Wim** arms on a schedule and has a siren | It arms at the set time once an administrator has approved it, and the siren waits for an alarm |
| **Jonas** wants the alarm on when everybody has left | It arms after the last person leaves, not while the partner is still home, and coming home doesn't disarm it |
| **Nora** arms by closing the front door | Closing the door arms, opening it doesn't, and the siren still works after she renames it |
| **Tove** is on holiday in Tokyo | The light at home follows the time at home |

### Alerts and SOS

| Person | What it shows |
| --- | --- |
| **Sofia** writes her own messages | Her words reach the phone, and the escalation follows a minute later |
| **Leon** misses the first alert | He gets a reminder, it stops when he disarms, and the Disarm button on his phone still needs a PIN |
| **Zoe** wants messages instead of a siren | Each rule sends its message when it should, and a door opened four times quickly sends one |
| **Vera** has an emergency button beside the bed | Pressing it starts an SOS, and letting go or acknowledging it doesn't end it |

### When things go wrong

| Person | What it shows |
| --- | --- |
| **Hugo** loses power, also while the alarm sounds | An armed house is still armed when the power is back, and nothing he saved is lost |
| **Igor** renames sensors and restarts while the alarm is armed | RUBISE follows the new names, and a restart doesn't silence an alarm |
| **Otto** locks the settings, then removes RUBISE and adds it again | A restart during the entry delay isn't a way in, and the settings are kept |
| **Karl** restores a backup | His zones and people come back, and the backup contains no PINs |
| **Tiago** updates from an older version | People, zones, modes and sensors are the same afterwards |
| **Kim** has bad Wi-Fi | The panel and the server agree afterwards, whatever happened to the connection |
| **Mona** and her partner change settings in the same second | Both changes are kept. If it's the same setting, one of them is asked |

### Cards, automations and devices

| Person | What it shows |
| --- | --- |
| **Bela** adds the alarm card to a dashboard | It needs no YAML, and every layout and theme works |
| **Yara** looks up what happened during an alarm | Alarm History names the person and the sensor, and survives a restart |
| **Cleo** copies the examples from the [automation guide](automations.md) | They work, and history names the automation's user without showing the PIN |
| **Greta** has an MQTT keypad | Commands are off until she turns them on, and repeated or expired ones are ignored |
| **Ines** makes devices in the YAML Builder | The files are valid and contain no passwords, and a pin used twice is pointed out |
| **Oskar** wires a keypad from the picture | The picture, the form and the file use the same pins |
| **Runa** wires a tag reader with only a phone beside her | The wiring picture works by touch, in German |

### Screens and languages

| Person | What it shows |
| --- | --- |
| **Ada** is blind and uses a screen reader. Her sister zooms to 200% | Every control has a name that can be read out, windows keep the focus, and nothing needs scrolling sideways |
| **Hilda** has a tiny phone and no mouse | Every tab opens from the keyboard and fits a screen 320 pixels wide |
| **Fatima** speaks Portuguese and puts emoji and Arabic in her sensor names | The panel starts in her language and keeps the names as typed |
| **Dario** changes the language, clock and tabs | The language changes at once, a hidden tab stays hidden, and nothing is cut off on a tablet or phone |
| **Pia** opens every tab in the 36 other languages and styles | No text is missing or runs off a phone's screen |

## The latest result

On 28 December 2026, all 50 people passed twice in a row on version 1.0.1. They used the
published file, the same one that HACS installs. One round has 1,197 checks. Most used Home
Assistant 2026.12, and some used 2026.10.2, the oldest version RUBISE supports.

More than 5,500 automated tests check the separate parts of RUBISE as well. The 50 people
check that those parts work together.

## What they can't show

- **Real hardware.** The sensors, sirens, cameras and phones are simulated. Radio range,
  batteries and wiring are different in every home.
- **Delivery to a real phone.** The run ends where Google or Apple would take over.
- **The phone app.** Vito tests the server's side of it, not the app itself.
- **Good translations.** Pia finds missing and cut-off text, not a clumsy sentence.
- **Years of use.** The longest run takes about 17 minutes.

Nobody has tested your home, so do that yourself.
[Test your alarm](manual.md#test-your-alarm) shows how, and
[Safety, security and limits](safety-and-security.md) lists what to check before you rely
on the alarm.
