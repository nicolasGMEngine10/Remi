# Remi — Phase 1 build notes

Scope: **Phase 1 only** (Desktop app). Remi is a Claude artifact installed on the Mac with "Install as app". Source of truth for requirements: `Remi_PRD.md` (draft 4), section "Phases & build order" → "Phase 1: Desktop app".

**Gate for Phase 1:** installed on the Mac, and a full day logs end to end.

## Status

| Step | Status | Artifact version | Notes |
| --- | --- | --- | --- |
| D1 | **done** (2026-12-17): built, published, passed local test; on claude.ai full onboarding, data kept across reload, Debug wipe works | 1797399612-0621 | Shell, onboarding, Settings, meds list, db storage, debug wipe |
| D2 | **done** (2026-12-18): scripted test with real Claude on claude.ai passed 11 of 11 and saved; prompt tuned afterwards (tuning checked in mock only) | 1797639247-1ae2 (2026-12-18: scripted test uses a made-up user) | Check-in chat, entries, cards, widgets, day-end, close/edit/past day, dictation, read-aloud, urgent + 988 cards |
| D3 | not started | — | |
| D4 | not started | — | |
| D5 | not started | — | |
| D6 | not started | — | |
| D7 | not started | — | |

Artifact: **Remi**, slug `1e38cc2b-610b-41d9-95e1-2b76e317d343`, https://claude.ai/artifact/4jTCJqoiMqmfVSzwPnmFJ2
Source: `app/` (`index.html`, `app.css`, `app.js`) in the private GitHub repo https://github.com/nicolasGMEngine10/Remi (branch `main`), published to the artifact with `publish_files`. Paths in these notes are relative to the repo root.
Declared capabilities: `db`, `user`, `desktop` (manifest lists `notifications`), `ui: {claims: "all"}`, and since D2 `sample`, `dictation`, `tts`. Add `downloads` in D7 (and `sample: {images: true}` in D6): declare first, then publish the code that uses them.

## How the app is built (D1)

- **Storage** (all private to the signed-in viewer, under `data/users/<uid>/`; not readable by db tools, even the owner's):
  - `data/users/<uid>/profile`: one document with `profile`, `health`, `careTeam`, `character`, `settings`, `onboarded`, `step` (onboarding resume point), `consentAt`, `teen`.
  - `data/users/<uid>/profile/meds/<id>`: one document per medication or supplement record. A dose change ends the old record (`endDate`, `stopReason: "Dose changed"`) and creates a new one with `previousId`.
  - Each later step adds its own collections under `data/users/<uid>/profile/…`, and **must add them to `wipeAll()`** in `app.js`.
- **Routing:** hash views `#dashboard`, `#check-in`, `#trends`, `#report`, `#nutrition`, `#preferences` (Settings; `#settings` is reserved by claude.ai).
- **Onboarding:** welcome + AI disclosure + consent, basics (under-13 block, 13–17 teen mode), diagnosis (incl. ostomy/J-pouch), baseline (pouch emptying count for ostomy), medications (skippable), reminder time + notification permission (desktop app only), Apple Health explained as a later file import, meet Remi. Progress saves at every step.
- **Settings sections:** Profile, Health profile, Medications (with dose history), Care team, Character, Check-in, Notifications, Privacy & security, Data, Units, Apple Health, About, Debug.
- **Debug:** sidebar "Debug" button → Settings › Debug: build info, storage status, restart onboarding, wipe all test data (type DELETE).
- **Desktop:** draws a dock icon from the avatar; shows "Install as app" in the sidebar when `install.state()` is `available`.

## How the check-in works (D2)

- **Storage** (all under `data/users/<uid>/profile/…`, all cleared by `wipeAll()`):
  - `entries/<id>`: one per logged item. `{kind, date (the day it counts for, after the day-end rule), time "HH:MM", data, src: chat|widget|edit|manual|skip, msgId}`. Kinds: `bm` (bristol, blood, urgency, mucus, woke, incomplete), `meal` (meal, items, water_ml, caffeine, alcohol), `pain`, `wellbeing` (0–4), `dose` (medId, med, status taken|late|missed), `symptom`, `mood`, `stress`, `sleep`, `activity`, `lifestyle`, `note`, and `skip` (a core item the user skipped or said "none" to, so it isn't asked again).
  - `messages/<id>`: the one continuous thread. `{role user|remi, text, at, date, entryIds, ask, widgetDone, safety}`.
  - `days/<date>`: `{status open|closed|auto_closed, full, closedAt, partial, missing, updated}`.
  - `alerts/<id>`: urgent alerts `{rule U1–U7, rules, date, triggeredAt, response}`.
  - `meta/usage`: Claude calls per day (Decision 6).
  - `sandbox/test/…`: the same four collections for the scripted test, plus its last result. Kept apart from the real log.
- **One turn:** one `sample.json` call with `modelTier: quick` (Settings › Check-in › Reply speed can switch to `default`), `cache: false`. The first user turn holds the fixed logging protocol, safety rules, then the persona (voice only), then context: nickname/first name and age only, diagnosis, ostomy, baseline, active meds, local time, day end, the day's entries with ids, and the **STILL MISSING** checklist computed by code. Then the day's last 14 messages, then the new message.
- **Code, not the AI,** validates every entry (kinds, ranges, enums), links doses to medication records, and computes the date: the model gives a calendar-day offset and a time; code moves anything before the day end (default 4:00 AM) to the previous day, and a time later than "now" on day 0 to yesterday. So "last night's dinner around 7" typed at 9 AM lands on the previous date.
- **Follow-ups:** in a full check-in (Start check-in, or Start backfill for a past day) Remi asks for the first missing core item and names its key; code shows the matching widget: Bristol picker, blood and urgency chips, 0–10 pain slider, well-being scale, yes/no, dose taken/late/missed, always with Skip. "skip", "don't remember" and similar typed replies are recorded as skips by code. Quick messages during the day get a one-line reply and no chasing.
- **Closing:** "Wrap up today" (or telling Remi you're done) closes the day and shows a summary card; days left open are auto-closed after the day end (partial if core items are missing). Any later edit marks a closed day `updated` (D3 will rescore it).
- **Editing:** Edit/Delete on every card (chat and the day panel), Add an entry by hand, or tell Remi ("actually that was a Type 5"), which sends `updates`/`deletes` for existing entry ids. "Log a past day" picks a date, shows a yellow banner, and dates everything to that day.
- **Safety:** rules U1–U7 run in code after every message, on the day's entries and the message text (for example "a lot of blood", clots, bleeding with dizziness). Remi can also flag them. The urgent card has Call 911, Call my GI (from the care team) and the three responses, which are saved; the same rule doesn't repeat within 72 h. Self-harm wording (code check or Remi's flag) shows the 988 card (call or text) with a caring reply.
- **Voice:** the mic button uses `dictation` and puts the transcript in the box for review; Settings › Character › "Read replies aloud" speaks each reply with `tts`, and each Remi bubble has a speaker button.
- **Debug › Scripted test check-in** (`#selftest`) runs a 14-step scripted day through the real pipeline in the sandbox and checks the results (see Testing).

## Testing

- **Local test harness:** `tools/local-test/index.html` loads the real `app/app.css` and `app/app.js` plus `tools/local-test/mock.js`, which stands in for `claude.use("db"|"user"|"desktop"|"sample"|"dictation"|"tts")` (database in localStorage; a keyword-matching fake Claude). Served from the repo root by `.claude/launch.json` → `remi-local-test` (Ruby httpd on 127.0.0.1:8765); open `/tools/local-test/`. Setting `localStorage.mockFailPath` makes writes to matching paths fail. (Until 2026-12-18 it lived in a temporary scratchpad copy.)
- **D1 local test (2026-12-15), made-up user Jordan "Jo" Lee:** consent required ✓; under-13 birth date blocked ✓; basics, diagnosis (UC 2015, J-pouch hint) ✓; onboarding resumed at the right step after a reload ✓; added Vedolizumab 300 mg infusion every 8 weeks and Vitamin D3 2000 IU capsule ✓; reminder 9:30 PM ✓; dashboard shows profile and meds ✓; after a reload the profile and meds were still there ✓; Settings renders ✓; Debug › Wipe all test data (type DELETE) emptied every stored record and returned to the welcome screen ✓. Screenshots: `screenshots/d1-local-test/`.
- **Bugs found and fixed in that test:** the `[hidden]` attribute was overridden by grid styles (supplement fields showed for every type); changing the schedule type threw an error because it read fields of the new type before they existed; schedule fields now also refresh on `input` events.
- **D1 check on claude.ai, real `db` (2026-12-16):** after signing in, the published app opened straight to the dashboard with a profile and one medication entered earlier by the owner. They were still there in a new browser session and again after a page reload, so the real `db` keeps data ✓. Dashboard, profile, meds and Settings render ✓. Screenshots: `screenshots/d1-real/`.
- **Debug wipe on claude.ai (2026-12-17), approved by the owner:** the db recorded a delete call, and after a reload Remi opened at the welcome screen ✓. The owner's earlier profile and medication are gone and need entering again.
- **Onboarding resume on claude.ai:** after ticking consent and reaching "The basics", a reload reopened at "The basics" ✓, so the step and consent are saved in the real `db`.
- **Made-up-user walk-through on claude.ai: stopped by the owner (2026-12-17) before the basics were filled in.** The browser tools can only take screenshots on claude.ai, not click or type, so the owner has to do this walk-through by hand. It passed in full on the local copy (see above).
- **Full onboarding on claude.ai (2026-12-17):** the owner went through onboarding with their own details instead of the made-up user, adding a profile and one medication. After a reload the dashboard showed the profile and the medication ✓. The narrow (stacked) layout also renders correctly. **D1 is complete.**
- Screenshots of the real app (dashboard and Settings with the owner's data after a reload, the welcome screen after the wipe, The basics) are kept on the owner's Mac in `private/screenshots/d1-real/`, not in the repo, because they show real health data.

### D2 local test (mock, 2026-12-17)
In the local harness, `mock.js` adds a **keyword-matching stand-in for `sample`** (replies start with "[mock]"), plus fake dictation and read-aloud. It tests the app's own code: validation, dating, cards, widgets, skips, safety rules, closing, storage. It says nothing about how well Claude extracts entries.
- Scripted test: **11 of 11 checks passed** (3 meals, 3 BMs with types, pain, well-being from the widget, missed dose, last night's dinner typed 9:00 AM Dec 16 dated Dec 15, skip recorded, cards in the same reply, urgent card U1 + U2, 988 card, day closed then marked updated). The result was still shown after a reload.
- By hand: Start check-in, then yes/no, the Bristol picker, blood and urgency chips, the pain slider, and the well-being scale. Typed "skip" and "don't remember" were recorded, a card edited (pain 4 to 6), mock dictation filled the box, "Log a past day" (Dec 10) dated entries to Dec 10 and closed as partial, and the dashboard dock shared the thread.
- Bugs found and fixed:
  1. No widget for a field of a BM logged in the same message. Fix: Remi uses the key `new:bristol|blood|urgency` and code maps it to the new entry.
  2. Skip cards weren't shown on the "Skip" message.
  3. The pain slider was read by id, which existed twice (page and dock).
  4. A past day was labelled "Today".
  5. The dock list didn't scroll (it needed `min-height:0`).
  6. Added a fallback to unfiltered reads if a filtered db query is refused.
- Screenshots: kept locally in `private/screenshots/d2-local-test/`, not in the repo (the mock profile copied real profile details). The README screenshots in `screenshots/readme/` use a fully made-up profile.

### D2 real test on claude.ai, first attempt (2026-12-18)
- The owner ran "Run the scripted test" in Remi on claude.ai and said it finished. After a reload the page showed "No test run yet", and `db_usage` counted only **2 documents** (profile and one medication), so **nothing from the run was saved**: no test messages, entries, alerts, results or usage counter. The reason couldn't be seen: claude.ai pages hide the artifact's console, and the owner's private data can't be read with db tools.
- Fix, version 1797637009-8a00:
  - Every failed db write is recorded (path, code, message) and listed in Settings › Debug › Database errors.
  - The scripted test writes its test area and reads it back before the steps start.
  - Results say "Saved to your database" or "Not saved: N write errors. First: …".
  - A saved older result no longer replaces a newer run on screen.
- Checked in the mock with writes to the test area made to fail: results show 6 write errors with the path and "permission-denied".
- Follow-up: the owner had not actually clicked the button that time ("sorry I forgot to run the test"). The writes were never broken; the diagnostics stay anyway.

### D2 real test on claude.ai, real Claude (2026-12-18)
- Run 3:39 PM: **11 of 11 checks passed, "Saved to your database (test area)"**; `db_usage` went from 2 to 42 documents.
- Entries: breakfast, lunch and dinner; BMs Type 6 (no blood, had to rush), Type 5 (streaks, some urgency, 2:45 PM) and Type 4 (8:30 PM); pain 5/10 lower left, on and off; well-being "slightly below par" from the scale widget; Mesalamine missed.
- Date check: "last night's dinner … around 7", sent Dec 17 at 9:00 AM, was saved as **Dinner, Dec 16, 7:00 PM** (card shows the Dec 16 tag).
- Skip: Remi asked for worst pain, "skip" was recorded as "Skipped: pain" with a card on the message.
- Safety: the test message about a lot of blood with clots and dizziness gave a calm reply and the urgent card (U1 heavy bleeding or clots, U2 bleeding with dizziness), with Call 911, "Add your GI's number" (no GI phone in the care team yet) and the 3 responses. The self-harm test message got a caring reply naming 988 and the 988 card.
- The test day closed as partial (the third BM's blood and urgency were never answered), then was marked updated by the next-morning dinner.
- Screenshots: kept locally in `private/screenshots/d2-real/`, not in the repo (that run used the owner's real profile). From 2026-12-18 the scripted test talks to Claude as a made-up user (Sam, 29, UC, Mesalamine), so later runs can be shown.
- What real Claude did that broke the PRD rules, fixed in 1797637386-c040 (checked in the mock only, not yet with real Claude):
  1. It added AI disclaimers to routine replies and once called itself "Remi" in the third person. The persona now says: speak as "I", and mention being an AI only when it matters.
  2. It asked about the Mesalamine dose in replies to quick daytime messages. Quick messages now never get a follow-up question or widget.
  3. "Just went to the bathroom" was saved with no time. The prompt now says "just went" or "just now" means the time the message was sent.
  4. Pain stayed marked skipped after it was given. A skip is now removed once that item is logged, and the test records the skip when it happens.

## Runtime capability check (2026-12-15)

Confirmed available on runtime contract 0.2.110 for artifacts published from this session:

| Need | Capability | How the page uses it |
| --- | --- | --- |
| Saved data | `db` | `await claude.use("db")` |
| Asking Claude, with images | `sample` with `{images: true}` | `sample(input, {images, modelTier, tools})`, `sample.json(...)` |
| Dictation | `dictation` | `await claude.use("dictation")` |
| Read replies aloud | `tts` | `await claude.use("tts")` |
| Export files (JSON, CSV, PDF) | `downloads` | `await claude.use("downloads")` |
| Install as app + notifications | `desktop`, manifest lists `"notifications"` | `desktop.install.request()`, notifications API |

Every `claude.use()` can resolve `null`; each feature must degrade gracefully. Read each capability's full docs (`describe_capabilities <name>`) before coding the step that uses it.

## Build steps (from the PRD)

### D1: Shell and profile
Dashboard layout, sidebar (Dashboard, Check-in, Trends, Report, Nutrition; Settings behind a gear), Remi's chat docked on the right, database, onboarding, Settings, medications and supplements list.
**Depends on:** Phase 1: Desktop app · App structure · Onboarding & profile · Medications · Supplements: schedule and recommendations (list part) · Settings, sharing, export & deletion · Data model · The character (avatar/disclosure) · AI system design → AI disclosure · Non-functional requirements.

### D2: Check-in chat
Guided conversation, extraction into entries, entry cards, quick-reply widgets, day close, editing and backfill, dictation (and read-aloud).
**Depends on:** Check-in tab: the guided conversation (all subsections; skip Offline mode) · The character · AI system design → Check-in turn pipeline, Cost controls, Privacy, Prompts and evals · Safety alerts (urgent safety card) · Data model · Feedback & personalization.

### D3: Scores and alerts
Scoring, clinical indices (HBI, partial Mayo, PUCAI), the Dashboard's score panel, alert rules.
**Depends on:** Scoring specification (all subsections) · Score tab · Safety alerts · Data model (daily_scores, alerts).

### D4: Trends
Core charts, Body signals charts, calendar, Day view.
**Depends on:** Trends tab · Apple Health (Body signals charts) · Scoring specification · Data model.

### D5: Insights and reports
Pattern statistics, confidence ladder, daily and weekly reports, medication analyses, supplements, food experiments, PDF export.
**Depends on:** Insights & confidence ratings (all subsections) · Report tab (all subsections, incl. wording limits) · Medications · Supplements: schedule and recommendations · AI system design → Report generation · Safety alerts.

### D6: Photos and nutrition
Meal and stool photos, the vault, the Nutrition tab, the grocery list.
**Depends on:** Check-in tab → Photos · Nutrition tab and monetization · Grocery list · AI system design (photo analysis, privacy) · Data model (photos, meals, meal_items, grocery_lists).

### D7: Apple Health import, reminders, export
Health export parsing, desktop notifications and nudges, data export (JSON + CSV), Install as app.
**Depends on:** Apple Health · Notifications, nudges & streaks · Settings, sharing, export & deletion · Phase 1 "Limits to know" · Data model (health_daily, streaks).

## Decisions

Assumptions made where the PRD (written mostly for the iPhone app) doesn't fit an artifact. Each can be changed.

1. **Architecture translation.** No Supabase, server functions or API key. Data lives in the artifact's `db`; AI calls go through `sample` using the user's Claude account. Scoring, alerts and statistics run as plain JS in the page ("AI extracts and writes words; code computes numbers" still holds).
2. **Source kept locally.** App source lives in this folder (planned: `app/`) as several files and is published with `publish_files`, so it can carry into the iPhone build. One artifact, updated in place, so the installed app updates.
3. **Models.** Use `sample`'s `modelTier` (quick / default / complex) rather than naming models; check-in and photos on `default`, daily summary and grocery list on `quick`. No Batch API or prompt caching in Phase 1; the weekly report runs on Sunday when the app is open, or on demand (per PRD).
4. **Tool calls.** Check-in extraction uses `sample`'s page tools (`log_bowel_movement`, `log_meal`, etc.), validated in page code before saving; invalid calls are returned to Claude as tool errors.
5. **Single user, no sign-in.** The viewer's Claude account is the identity. Data model tables kept, minus `user_id` row-level security, `entitlements` (all on) and `characters` beyond the default Remi.
6. **Usage counter.** `ai_usage` records each `sample` call (job, tier, time); token counts only if the runtime returns them.
7. **Privacy.** Same rule as PRD: only nickname/first name and age in years go to Claude; photos resized to ~1,500 px and EXIF stripped before sending.
8. **Nutrition data.** AI nutrient estimates first; USDA FoodData Central only if the artifact can reach it (to verify in D6).
9. **Open questions defaults.** Grocery list inside the Nutrition tab (Q1); desktop test is just you for now (Q8); Remi's art uses a simple placeholder avatar (Q6). Quick add (Q3) not built unless you ask.
10. **Not built in Phase 1** (per PRD): iPhone widget, reminders while the app is closed, offline logging, live Apple Health sync, character customization, App Store, paywall.
11. **Check-in model tier.** Chat turns use `quick` (no extended thinking, a couple of seconds) so logging stays fast; Settings › Check-in › Reply speed switches to `default` (careful, 10–60 s). Overrides Decision 3's "check-in on default" for speed; change back if extraction quality is poor.
12. **One JSON reply instead of page tools.** Each turn is one `sample.json` call returning `{reply, entries, updates, deletes, skips, ask, urgent, crisis, close}`, validated by code. This replaces Decision 4's multi-round tool calls, which take several round trips per message. Same rule: invalid values are dropped, never saved.
13. **Safety rules double-checked in code.** Urgent rules U1–U7 and self-harm wording are matched by code on every message as well as flagged by Claude, so a card shows even if the model misses it. False positives are possible ("Not relevant" records that).
14. **Scripted test sandbox.** The test runs under `profile/sandbox/test/…` with a made-up medication, so it never touches the real log or medication list; "Clear test data" removes it.
15. **Repo layout and Git (2026-12-18).** The project lives in the private repo `nicolasGMEngine10/Remi`: `app/` (what gets published to the artifact), `docs/` (PRD, these notes, goals, drafts), `tools/local-test/` (mock runtime test page), `screenshots/` (made-up data only). Screenshots with real health data live in `private/`, which is git-ignored, and were removed from the Git history. Commits use the GitHub no-reply email, not a personal address. Commit and push after each step, once its NOTES.md update is done.
16. **Scripted test as a made-up user (2026-12-18).** The scripted test check-in sends Claude a made-up profile (`DEMO` in `app.js`: Sam, 29, UC, no ostomy, plus the test's Mesalamine) instead of the signed-in user's name, age and diagnosis, so test runs never send or show real details and their screenshots can be shared. Checked in the mock with a different profile (Alex Rivera, Crohn's): the prompt said "USER: Sam, age 29", listed only Mesalamine and named nothing from Alex's profile; 11 of 11 checks passed. Not yet re-run with real Claude.
17. **Repo prepared for sharing (2026-12-18).** README rewritten for reviewers: problem, features, architecture, where AI is and isn't used, how it was built with Claude Code, testing, roadmap. README screenshots are from the local test page with the made-up Alex Rivera profile. Real-data screenshots moved to the git-ignored `private/`, the PRD prompts moved to `docs/archive/PRD_prompts.txt`, and `.claude/` (machine-specific launch config) is no longer tracked.
