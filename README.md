# Remi

Remi is a gut-health companion for people with inflammatory bowel disease (IBD). You chat with a friendly character about meals, bathroom trips, pain and how you feel. Remi turns that into a daily log, and later builds scores, trends and reports from it.

This repo holds **Phase 1: the desktop app**. Remi runs as a Claude artifact on claude.ai and is installed on a Mac with "Install as app". It uses the artifact runtime instead of a server: `db` for saved data, `sample` to ask Claude, `dictation` and `tts` for voice, and `desktop` for the dock icon and notifications.

## Folders

| Folder | What's in it |
| --- | --- |
| `app/` | The app itself: `index.html`, `app.css`, `app.js`. These three files are what gets published to the artifact. |
| `docs/` | `Remi_PRD.md` (the product requirements), `NOTES.md` (build log: status, how each step works, test results, decisions), `Remi_Phase1_Goals.md`, the PRD prompt, and earlier drafts in `docs/archive/`. |
| `tools/local-test/` | A local test page. It loads the real `app/` files with `mock.js`, which fakes the runtime: the database in `localStorage`, and a keyword-matching stand-in for Claude whose replies start with "[mock]". It tests the app's own code, not Claude. |
| `screenshots/` | Screenshots from each step's tests. `*-local-test` used the mock; `*-real` came from the real app on claude.ai. |

## Build status

| Step | What | Status |
| --- | --- | --- |
| D1 | Shell, onboarding, profile, medications, Settings | Done |
| D2 | Check-in chat: entries, cards, quick replies, day end, past days, voice, safety cards | Done |
| D3 | Scores and alerts | Next |
| D4–D7 | Trends; insights and reports; photos and nutrition; Apple Health import, reminders, export | Not started |

`docs/NOTES.md` has the details.

## Running the local test

The test page is served by Ruby's built-in web server. From a normal Terminal you can serve the repo directly:

```bash
ruby -run -e httpd . -b 127.0.0.1 -p 8765
```

Then open http://127.0.0.1:8765/tools/local-test/.

In the Claude desktop app's preview, macOS doesn't let the web server read files in `~/Desktop`. So `tools/local-test/sync.sh <folder>` first copies `app/` and `tools/` to a temporary folder, and the `remi-local-test` entry in `.claude/launch.json` serves that folder. That path is machine-specific, so run the sync again after each change. The first time, you'll need to go through onboarding, or seed a profile.

## Updating the app

The live app is a private Claude artifact. Edit the files in `app/`, test them on the local page, then publish the three files to the artifact (Claude Code does this with the artifacts tools), which updates the installed app too. Adding a new runtime capability means declaring it first, then publishing the code that uses it.
