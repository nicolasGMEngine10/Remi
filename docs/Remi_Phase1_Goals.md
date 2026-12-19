# Remi — Phase 1 goal conditions (desktop app)

Ready-to-paste goals for building the Remi desktop app, one build step at a time (D1–D7 in `Remi_PRD.md`, Phase 1).

## How to use this file

1. Put `Remi_PRD.md` in the project folder you open in Claude Code.
2. Turn on auto mode, so goal turns can run without asking before each tool call.
3. Paste **Step 0** first, as a normal message (not a goal). It sets up the project and checks whether Claude Code can make an installable artifact.
4. Paste one goal at a time. When it finishes, try the app yourself, ask for any fixes in plain messages, and only then paste the next goal.
5. Each goal ends with "or stop after N turns" so it can't run on forever. If it stops on the limit, send `/goal` with no text to see where it got to, then paste the same goal again to continue.

If Step 0 finds that Claude Code can't publish an installable artifact, build Phase 1 in a regular Claude chat instead: paste each goal's text there **without** the `/goal` at the start.

---

## Step 0 — Setup check (paste as a normal message)

```
Read Remi_PRD.md, especially "Phases & build order", Phase 1 (Desktop app). We are building ONLY Phase 1: Remi as a Claude artifact that I install on my Mac with "Install as app". Do not start building yet.

First, tell me plainly whether you can publish a Claude artifact from this session that I can install with "Install as app", with these runtime capabilities: db (saved data), sample (asking Claude, with images), dictation, tts, downloads, and desktop (notifications). If you can't, say so and stop.

If you can, create NOTES.md in this folder with: the Phase 1 build steps D1–D7 from the PRD, a short list of the PRD sections each step depends on, and a "Decisions" section for anything you have to assume. Keep NOTES.md updated at the end of every step. Then wait for my first goal.
```

---

## D1 — Shell and profile

```
/goal Step D1 of Phase 1 in Remi_PRD.md is built and published as one Claude artifact: (1) a dashboard layout with a left sidebar of Dashboard, Check-in, Trends, Report and Nutrition, plus Settings behind a gear icon, with placeholder panels where later steps will go; (2) the onboarding flow from "Onboarding & profile" (welcome and AI disclosure, basics with optional nickname and the under-13 block, diagnosis including ostomy or J-pouch, baseline bowel movements, medications, reminder time, Apple Health explained as a file import for later, meet Remi); (3) Settings with every section in the PRD's Settings table that applies to the desktop app; (4) the medications and supplements list with dose, schedule and start date; (5) all data saved in the artifact's db so it survives a reload; (6) Remi's name and a simple placeholder avatar, and a debug menu that can wipe test data. You have walked through onboarding with a made-up user, reloaded the page, and shown me that the profile and medications are still there, with a screenshot of the dashboard, onboarding and Settings. NOTES.md is updated. Or stop after 40 turns.
```

## D2 — Check-in chat

```
/goal Step D2 of Phase 1 in Remi_PRD.md is built into the same artifact, following "Check-in tab: the guided conversation" and "The character": (1) a chat with Remi docked on the dashboard and full-size on the Check-in page, answering through the sample capability with Remi's persona and tone rules, using my nickname or first name; (2) every message turned into structured entries (bowel movements with Bristol type, blood, urgency; meals; pain; well-being; medication doses; other symptoms; mood, stress, sleep) saved in the db; (3) each entry shown as an editable entry card in the same reply; (4) quick-reply widgets for the Bristol picker, 0–10 pain slider, well-being scale and yes/no; (5) follow-up questions for each missing core item, accepting "skip"; (6) the day-end rule (default 4:00 AM) and dating by when things happened, so "last night's dinner" typed in the morning lands on the previous day; (7) closing the day, editing past entries, and "Log a past day"; (8) dictation into the chat box, and spoken replies as a Settings option; (9) the Urgent safety card in chat for the PRD's urgent triggers, and the 988 response. You have run a scripted test check-in covering 3 meals, 3 bowel movements, pain, well-being and a missed dose, and shown me the resulting entries, the "last night's dinner" date check, a skipped item, and the urgent card firing on a test message. NOTES.md is updated. Or stop after 50 turns.
```

## D3 — Scores and alerts

```
/goal Step D3 of Phase 1 in Remi_PRD.md is built into the same artifact, following "Scoring specification", "Score tab" and "Safety alerts": (1) the overall score and the five sub-scores (Symptoms, Stool, Feeling, Diet, Engagement) with the exact formulas, weights and re-weighting for missing sub-scores, computed when a day closes; (2) HBI, partial Mayo, Mayo PRO2 and PUCAI estimates, picked by diagnosis and age, labeled as estimates, hidden for ostomy users; (3) the Dashboard score panel: score ring, band, change vs. yesterday and the 7-day average, "why it moved" top 3 drivers, sub-score cards that open to their components and points, clinical index card, streak; (4) partial-day tags and recomputing a past day after an edit; (5) all alert rules in the three tiers, checked after each entry and at day close, shown as cards with Got it / Contacted my doctor / Not relevant, and no repeat within 72 hours; (6) every threshold and weight kept in one config object. You have worked through 3 test days by hand (a good day, a rough day, and a partial day), shown me that the app's scores and index values match your hand calculations exactly, and triggered one alert from each tier with test data. NOTES.md is updated. Or stop after 40 turns.
```

## D4 — Trends

```
/goal Step D4 of Phase 1 in Remi_PRD.md is built into the same artifact, following "Trends tab": (1) every core chart in the PRD's table (overall score, sub-scores, bowel movements vs. baseline, stool consistency, pain, blood, clinical index with bands, food vs. symptoms, medications as markers, calendar) plus the Body signals chart with an empty state until Apple Health data is imported; (2) time ranges 7D, 30D, 90D, 1Y and All, default 30D; (3) tapping a point or calendar day opens a Day view with every entry for that date, editable, and that day's score; (4) empty states for fewer than 3 logged days; (5) a debug-menu button that loads the four synthetic test users from "Building with Claude Code" (90 days each, with the planted patterns and Apple Health summaries) and one that clears them. You have loaded the synthetic Crohn's user and shown me a screenshot of every chart at 90D, plus a Day view opened from a chart point. NOTES.md is updated. Or stop after 40 turns.
```

## D5 — Insights and reports

```
/goal Step D5 of Phase 1 in Remi_PRD.md is built into the same artifact, following "Insights & confidence ratings", "Report tab", "Medications" and "Supplements: schedule and recommendations": (1) the pattern statistics in plain code, not the AI: exposures, outcomes, the 0–6 h, 6–24 h and 24–48 h windows (48–72 h for lifestyle), detrending, permutation test, Benjamini–Hochberg correction, confounder check, replication, and the confidence ladder with its evidence line; (2) the daily summary and weekly report with every section in the PRD, written by the AI only from a data bundle the code builds, with the insight-ID and banned-phrase checks and the footer; (3) the direction rules; (4) medication adherence, start-or-change, wearing-off and missed-dose analyses; (5) the supplement schedule with timing conflicts flagged, direct recommendations from a small curated library with the evidence level, the fixed closing note and every hold-back rule; (6) guided food experiments; (7) feedback on recommendations per "Feedback & personalization"; (8) weekly report export as a PDF through the downloads capability. Using the synthetic users, you have shown me that every planted pattern is found at Possible or higher with the right delay window, that the control user has no Likely links, one full weekly report, a supplement recommendation with its closing note, and a held-back case. NOTES.md is updated. Or stop after 60 turns.
```

## D6 — Photos and nutrition

```
/goal Step D6 of Phase 1 in Remi_PRD.md is built into the same artifact, following "Photos" in the Check-in section, "Nutrition tab and monetization" and "Grocery list": (1) meal photos dragged in or uploaded, analyzed into items with portions and estimated nutrients, then a Confirm meal sheet, with only confirmed items counted; (2) stool photos analyzed into an AI Bristol rating and visible notes with confidence, shown beside my own rating, a double-check prompt when they differ by 2 or more types, and photos kept in a hidden vault section that asks for confirmation before showing them and never appears in charts or exports; (3) the Nutrition page with daily totals, micronutrient flags and weekly trends; (4) the weekly grocery list from safe foods and swaps for triggers, with flare mode, check-off and "don't suggest again", and no nearby stores yet; (5) the Diet sub-score using confirmed items. You have run one meal photo and one stool photo through the flow and shown me the results, the Nutrition page for a seeded user, and a grocery list for the synthetic Crohn's user with no allergen or Likely trigger on it. NOTES.md is updated. Or stop after 40 turns.
```

## D7 — Apple Health import, reminders, export, install

```
/goal Step D7 of Phase 1 in Remi_PRD.md is built into the same artifact, completing Phase 1: (1) Apple Health import: I drop in the export.zip or export.xml from the Health app, it is parsed in the browser in chunks so a large file doesn't freeze the page, and the daily summaries from the "Apple Health" section are saved, feeding Body signals charts, the pattern statistics and the Body signals alert rules; raw samples are not stored; (2) desktop notifications for the daily reminder and up to 3 end-of-day nudges with the intensity setting, cancelled when the day closes, using the desktop capability's notifications permission only; (3) streaks with one rest day per 7 days; (4) a daily count of Claude requests shown in Settings; (5) "Export my data" as a ZIP of JSON and CSV through the downloads capability; (6) an install button that calls Install as app when available. You have imported a small test export you generated with a week of sleep, steps and resting heart rate, shown me the resulting daily summaries, fired a test reminder notification, downloaded an export file, and listed in NOTES.md anything from Phase 1 in the PRD that is still missing. Or stop after 40 turns.
```

---

## After each step: your 5-minute check

- Open the app and do the thing the step was for (onboard, log a day, check a score).
- Note anything that feels wrong, slow or confusing, and ask for fixes in plain messages before the next goal.
- Glance at NOTES.md: the "Decisions" list is where Claude records what it assumed.

When D7 is done, install the app and start Phase 2: 4 to 6 weeks of daily logging.
