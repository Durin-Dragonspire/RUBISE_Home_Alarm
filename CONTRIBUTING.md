# Contributing

Bug reports, fixes, translations and corrections to the guides are welcome. For a larger change, open an
[issue](https://github.com/Durin-Dragonspire/RUBISE_Home_Alarm/issues) first, so we can agree
on how it should work.

## Run the tests

You need Python 3.14 and Node.js 22 or newer. Home Assistant isn't needed.

```sh
pip install -r tests/requirements.txt
python tests/run.py                      # everything, a few minutes
python tests/run.py test_open_sensors    # one file
python tests/run.py "test_mqtt*"         # all files that match
```

GitHub runs them on every pull request too. A few tests are skipped. They compare the
integration with the maintenance scripts, the developer notes or the phone app, which aren't
in this repository.

The panel also has tests in a real browser:

```sh
npm install --prefix .cache/panel-browser --no-save playwright lit
npx --prefix .cache/panel-browser playwright install chromium
python tests/run.py panel_edit_browser
```

## Where things are

| Folder | What it holds |
| --- | --- |
| `custom_components/home_alarm/` | The integration |
| `custom_components/home_alarm/www/` | The panel, the history page and the dashboard card |
| `custom_components/home_alarm/www/home_alarm/i18n/` | The panel's languages, one file each |
| `custom_components/home_alarm/translations/` | The texts of Home Assistant's own dialogs |
| `docs/` | The guides, also at [rubise.eu/docs](https://rubise.eu/docs/) |
| `tests/` | The tests |

## Before you open a pull request

- Add a test that fails without your change.
- Keep to RUBISE's own actions, files and data. RUBISE may not change what belongs to another
  integration, and `test_integration_boundaries.py` checks that.
- A new text needs an entry in every language. If you don't speak one, use the English text and
  say so in the pull request.
- If your change makes a guide wrong, correct the guide too.
- Never include a real PIN, token, address or backup, not even in a test.

Each version of this repository is built from a development repository. An accepted change is
added there with your name on it and arrives here with the next version. Your pull request is
then closed with a link to that version, so it won't show as merged.
