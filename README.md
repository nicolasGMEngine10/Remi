# Remi

**An AI companion that turns a gut-health diary into a two-minute conversation.**

People with inflammatory bowel disease (Crohn's disease and ulcerative colitis) are told to find their triggers by keeping a food and symptom diary. Few keep one for long, and almost nobody analyzes it. Remi replaces the form with a chat: you tell a friendly character about your meals, bathroom trips, pain and mood, and it turns that into a structured daily log. Later steps build scores, trends and reports from that log for you and your GI doctor.

This repo is **Phase 1: a working desktop prototype**, built as a Claude artifact and installed on a Mac with "Install as app". It's in active development: the profile and check-in chat are done, and scoring is next.

> Remi is an AI companion, not a doctor or a medical device. Every screenshot and test in this repo uses made-up data.

## What it does

<p>
  <img src="screenshots/readme/1-dashboard.jpg" width="49%" alt="Dashboard with Remi's chat docked on the right">
  <img src="screenshots/readme/2-check-in-bristol-picker.jpg" width="49%" alt="Check-in chat: a meal card and the Bristol stool scale picker">
</p>
<p>
  <img src="screenshots/readme/3-scripted-test-results.jpg" width="49%" alt="Scripted test results: 11 of 11 checks, with the urgent card and the 988 crisis card">
</p>

*Screenshots are from the local test page, with a made-up profile. Replies marked "[mock]" come from the keyword-matching stand-in for Claude described under [Testing](#how-i-check-quality).*

- **Check-in by conversation.** Type or dictate "had eggs and toast around 8, then ran to the bathroom at 9:30". Remi logs a meal and a bowel movement, shows each one as an editable card in the same reply, and asks for whatever is still missing.
- **Quick replies instead of typing.** Tap-to-answer widgets for the Bristol stool scale, a 0–10 pain slider, a well-being scale and yes/no questions. Every follow-up accepts "skip", which is recorded instead of asked again.
- **Dates that match real life.** The day ends at 4:00 AM, and entries are dated by when things happened, so "last night's dinner", typed the next morning, lands on the right day. Past days can be backfilled and edited.
- **Safety first.** Red-flag combinations (heavy bleeding with dizziness, severe pain with fever, and five more) show an urgent card with Call 911 and Call my GI. Mentions of self-harm show the 988 Suicide & Crisis Lifeline. Both are decided by code, never by the model.
- **Profile and medications.** Onboarding covers diagnosis, ostomy or J-pouch, and a full medication and supplement list with schedules. Settings holds the care team, used by the Call my GI button. Missed doses are logged from the chat.
- **Voice.** Dictation into the chat box, and Remi can read its replies aloud.

## How it's built

Remi runs entirely inside the Claude artifact runtime: no server, no API key, no build step. The app is plain HTML, CSS and JavaScript (about 1,100 lines of JS, no framework), and it uses the runtime's APIs for everything a backend would normally do.

```mermaid
flowchart LR
  U["User<br/>types, taps or dictates"] --> UI["Remi app<br/>HTML, CSS, vanilla JS"]
  UI -->|"prompt built in code:<br/>protocol, safety rules,<br/>persona, today's log,<br/>still-missing checklist"| S["sample.json<br/>(Claude)"]
  S -->|"one JSON reply:<br/>reply, entries, updates,<br/>skips, next question"| V["Code checks<br/>validate fields, compute dates,<br/>apply safety rules"]
  V --> DB[("db<br/>private per user")]
  V --> UI
  UI --- R["dictation, tts,<br/>desktop notifications"]
```

| Piece | What it does |
| --- | --- |
| `sample` | Asks Claude. Each chat turn is **one call that returns structured JSON** (the reply, new entries, edits, skips and which item to ask about next), not free text. |
| `db` | A document database, private to each signed-in user. Holds the profile, medications, entries, chat messages and closed days. |
| `dictation`, `tts` | Speech to text into the chat box, and replies read aloud. |
| `desktop` | Desktop notifications once Remi is installed as an app (the daily reminder arrives in D7). |

### Where AI is used, and where it isn't

- **Claude does the language work:** understanding a casual message, pulling out entries ("2 scrambled eggs, 1 slice toast, 1 coffee"), and writing a short, warm reply in Remi's voice.
- **Code does everything that has to be right:** it validates every field Claude returns, computes dates and times from the 4:00 AM day-end rule, works out which core items are still missing, and runs the safety rules. A model mistake can't put an entry on the wrong day or hide an urgent warning.
- **Prompt design.** Every call is stateless, so the app rebuilds the context each turn: a logging protocol (what to capture and how to format it), safety and medical limits, the character's persona, the user's profile summary, today's entries, and a still-missing checklist computed by code. There is no retrieval: a day's log is small enough to send whole.
- **Speed and cost.** Chat turns use the runtime's quick tier (no extended thinking), and a "careful" tier can be switched on in Settings. The app counts Claude calls per day so usage can be checked against plan limits.
- **Privacy.** Only a first name and age go to the model, never a last name or birth date. Data lives in the user's own private database under their Claude account.

## How I built it

I built Remi with **Claude Code**, working from a product requirements document I wrote first ([`docs/Remi_PRD.md`](docs/Remi_PRD.md), with earlier drafts in `docs/archive/`).

- **The PRD came first.** It covers the problem, users, every screen, the AI design, the scoring formulas, safety rules and a phased plan from desktop prototype to App Store.
- **The build is split into seven steps (D1–D7).** For each step I give Claude Code a goal with acceptance criteria. It builds the step, tests it, and records the results in [`docs/NOTES.md`](docs/NOTES.md).
- **NOTES.md is the build log.** It has the status, how each part works, every test run with its bugs and fixes, and a numbered list of design decisions with the reasons for them.
- **I review and test every step** in the real app before the next one starts.

## How I check quality

- **A local test page with a mock runtime** ([`tools/local-test/`](tools/local-test/)) loads the real app files, but swaps the runtime for fakes: the database lives in `localStorage`, and a keyword-matching stand-in plays Claude. That tests the app's own logic (validation, dating, follow-ups, widgets, saving) quickly and for free, and can simulate database failures.
- **A scripted test check-in, built into the app.** It plays a 14-step day through the real chat, against real Claude, in a separate test area of the database, as a made-up user. It then checks 11 things automatically:
  - 3 meals and 3 bowel movements logged, with Bristol types
  - pain, well-being (from the widget) and a missed dose logged
  - "last night's dinner", typed the next morning, dated the day before
  - a skipped item recorded
  - every entry shown as a card in the same reply
  - the urgent card and the 988 card fire on their test messages
  - the day closes, and is marked updated after a next-morning edit

  Latest real-Claude run: **11 of 11 passed** (December 2026).
- **What the tests caught.** The D2 mock run found six bugs in the app, each listed in NOTES.md with its fix. The real-Claude run surfaced prompt problems a mock can't, such as AI disclaimers in every reply and chasing a missed dose during a quick log, and the prompt was tuned for them.
- **Planned:** an eval suite of about 50 scripted conversations with expected entries, checking extraction accuracy, follow-ups, safety triggers and banned medical wording. It runs before any prompt or model change (see "Prompts and evals" in the PRD).

## Status and roadmap

| Step | What | Status |
| --- | --- | --- |
| D1 | Shell, onboarding, profile, medications, Settings | Done |
| D2 | Check-in chat: entries, cards, quick replies, day end, past days, voice, safety cards | Done |
| D3 | Daily score, sub-scores, clinical index estimates (Harvey-Bradshaw, partial Mayo), alerts | Next |
| D4 | Trends: charts, calendar, day view | Planned |
| D5 | Insights and reports: delay-aware food patterns with confidence labels, weekly report, PDF export | Planned |
| D6 | Meal and stool photos, nutrition, grocery list | Planned |
| D7 | Apple Health import, reminders, data export | Planned |

After Phase 1:

1. **Test and refine:** daily personal use for 4–6 weeks, to find out which ideas hold up.
2. **iPhone app:** rebuilt with Claude Code in Expo (React Native) with a Supabase backend and the Claude API, adding live Apple Health data, the camera, push reminders, a widget and offline logging.
3. **Beta test** on TestFlight.
4. **App Store launch.**

## Repo layout

| Folder | What's in it |
| --- | --- |
| [`app/`](app/) | The app: `index.html`, `app.css`, `app.js`. These files are what gets published to the artifact. |
| [`docs/`](docs/) | The PRD, the build log (`NOTES.md`), the Phase 1 goals, and earlier PRD drafts and prompts in `archive/`. |
| [`tools/local-test/`](tools/local-test/) | The local test page and mock runtime. |
| [`screenshots/`](screenshots/) | README screenshots and D1 test screenshots, all with made-up data. |

## Running it locally

The live app needs a Claude account, but the local test page runs anywhere. From the repo root:

```bash
ruby -run -e httpd . -b 127.0.0.1 -p 8765
```

Then open http://127.0.0.1:8765/tools/local-test/ and go through onboarding with any made-up details. Any static web server works in place of Ruby's.

If you run it from the Claude desktop app's preview: macOS doesn't let that web server read files in `~/Desktop`, so `tools/local-test/sync.sh <folder>` first copies `app/` and `tools/` to another folder to serve from.
