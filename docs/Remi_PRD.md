# Remi — Product Requirements (draft 4)

> Source of truth: the "Remi — Product Requirements (draft 4)" doc. This markdown copy is for Claude (save it in the repo as `docs/PRD.md`). Exported 2026-12-15.

Dec 15, 2026 · @Nicolas

Remi is an iPhone app for people with Crohn's disease or ulcerative colitis. Users chat with Remi, a cute gut mascot, to log meals, bowel movements and symptoms, and Remi reads sleep, activity and heart data from Apple Health. The app turns all of it into a daily 0–100 score, trend charts and an AI report on patterns and progress. Draft 4 starts Remi as a desktop app on your Mac, so you can test and refine the ideas before the iPhone app is built and launched on the App Store. The first draft called the app Healthi.

## The problem Remi solves

People with IBD are told to find their triggers by keeping a food and symptom diary, and few get usable answers from one. Remi turns that diary into a two-minute conversation and does the analysis for them.

**Who has it.** An estimated 2.4 to 3.1 million people in the US have IBD ([CDC](https://www.cdc.gov/inflammatory-bowel-disease/php/facts-stats/index.html)). About 6% of US adults meet the Rome IV criteria for IBS ([Gastroenterology, 2023](https://pubmed.ncbi.nlm.nih.gov/37595647/)).

**What goes wrong today**

- **Logging is a chore.** Paper, spreadsheets and tap-in forms are slow, so diaries end up incomplete, often on the bad days that matter most.
- **Nobody analyzes the diary.** Spotting that dairy tends to bring urgency 6–24 hours later, or that symptoms rise the week before an infusion, takes statistics most people can't do by hand.
- **Appointments run on memory.** GI visits are short, and recalling weeks of symptoms accurately is hard.
- **Wearable data sits unused.** Apple Watch heart and sleep data never meets the food and symptom log. A Mount Sinai study found that heart rate, resting heart rate and heart rate variability patterns shift during IBD flares, with changes up to seven weeks before them ([Mount Sinai, 2025](https://www.mountsinai.org/about/newsroom/2025/mount-sinai-study-finds-wearable-devices-can-detect-and-predict-inflammatory-bowel-disease-flare-ups)).

**The gap.** AI gut-health apps already exist, so Remi can't market itself as the first or only one. Most target IBS and low-FODMAP diets, with tap-in logging and photo food scanning. In a December 2026 review of App Store listings, none listed everything Remi combines:

- a conversation that asks for what's missing, instead of a form
- IBD clinical index estimates a GI recognizes (HBI, partial Mayo, PUCAI)
- delay-aware food and lifestyle patterns with honest confidence labels
- medication adherence and wearing-off views
- Apple Health body signals shown beside symptoms
- built-in safety alerts

**Similar apps** (from their App Store listings, December 2026)

| App | Focus | AI features listed |
| --- | --- | --- |
| [FlareCare](https://apps.apple.com/us/app/id6739485719) | IBS and IBD | Photo meal recognition, food correlations ranked by confidence, AI clinical summaries, Apple Health sync |
| [Mirae](https://apps.apple.com/app/id6769667060) | IBD | Plain-language logging, SCCAI and modified HBI check-ins, Apple Health sleep and resting heart rate, pre-visit summaries |
| [Flourish AI](https://apps.apple.com/pg/app/id6744552725) | IBS, IBD, reflux | AI companion, trigger scores, care plans, grocery lists |
| [Gutly](https://apps.apple.com/us/app/fodmap-ibs-tracker-gutly/id1441942351) | IBS, bloating | AI food trigger detection, AI advisor chat, daily digest |
| [Cara Care](https://apps.apple.com/app/id1133687886) | IBS and IBD, low-FODMAP | Analysis of best and worst days, 12-week program with dietitian chat |
| [Ayble Health](https://apps.apple.com/us/app/id1642365544) | IBS and IBD | Personalized care plan with a care team |

FlareCare and Mirae are the closest. Remi has to win on the experience (a character you talk to) and on depth (clinical indices, wearables and medications in one analysis).

**Positioning.** For people with Crohn's or colitis who are tired of guessing, Remi is the AI companion you talk to for a couple of minutes a day. It turns that chat into the picture your GI needs, and shows which foods, habits and medications move your symptoms, with honest confidence.

**Marketing lines (drafts)**

- "Talk to Remi. Understand your gut."
- "Two minutes a day to figure out your gut."
- "Stop guessing what's behind your flares."

**Claims to avoid.** "The first" or "the only" AI gut app (the apps above say otherwise), "predicts flares," "diagnoses," and "clinically proven" until a study shows it. The FTC expects health claims to be truthful and backed by solid evidence.

**Next condition.** Remi launches for IBD. IBS is a larger group and a natural second mode, but it needs its own scoring (such as the IBS Symptom Severity Score) and low-FODMAP features; see open question 2.

## Overview & goals

Remi succeeds if a person with IBD can log a full day in a few minutes of chat, and within 2–4 weeks sees patterns in their own data they didn't know about.

**Product in one line.** A friendly character interviews you about your day, turns the conversation into structured health data, and gives back a score, charts and an evidence-labelled report.

**Goals**

1. Make daily logging feel like a short chat, not a form: a typical check-in takes 2–5 minutes, and no core item is skipped silently.
2. Capture clean, timestamped data: every meal, bowel movement (Bristol type, blood, urgency) and core symptom.
3. Show a daily 0–100 score with a transparent breakdown, plus patient-reported HBI, partial Mayo or PUCAI estimates.
4. Surface food, lifestyle and medication patterns with honest confidence labels that never overstate.
5. Let users share reports with anyone through the standard iOS share sheet.
6. Work offline for logging, and never lose an entry.
7. Bring Apple Health data (sleep, activity, heart) into the same picture, with the user's permission.

**Non-goals**

- Diagnosing, predicting flares, or recommending medication changes.
- Replacing a gastroenterologist or dietitian. The app supports conversations with them.
- A website or an Android app. These come after launch.
- Compliance work for public launch (HIPAA, FTC, FDA). It happens in Phase 5, after testing, and the app is built so it can be added.

**Success metrics (private test)**

| Metric | Target |
| --- | --- |
| Check-ins that capture the full core checklist | ≥ 80% of started check-ins |
| Median check-in time | ≤ 5 min |
| Extraction accuracy on the AI eval suite | ≥ 90% of fields correct |
| Days logged per week (active users) | ≥ 5 |
| Insights engine on synthetic data | Finds every planted link at Possible or higher; no Likely links for the no-effect user |
| Crash-free sessions | ≥ 99.5% |

## Users

Remi is for people already diagnosed with Crohn's disease, ulcerative colitis (UC) or IBD-unclassified who want to understand what affects their symptoms. Teens aged 13–17 are supported; under-13s are blocked at sign-up.

| Persona | Situation | What they need from Remi |
| --- | --- | --- |
| Maya, 29, Crohn's | On a biologic infusion every 8 weeks; suspects some foods but isn't sure which | Quick logging after meals; food links with honest confidence; a report to bring to her GI |
| Daniel, 41, UC | Mild–moderate UC on daily mesalamine; busy; logs at night | A full end-of-day check-in in a few minutes; partial Mayo trend; adherence view |
| Ava, 15, UC | Diagnosed last year; a parent helps with appointments | A friendly, non-embarrassing tone; a pediatric-appropriate index (PUCAI); easy sharing with her parent |

**Edge cases the app must handle**

- **Ostomy (ileostomy or colostomy).** There are no bowel movements in the usual sense. The app sets a profile flag, asks about pouch output instead (times emptied, thickness), and hides HBI/Mayo. A fuller ostomy mode, with pouch-output scoring, needs clinician input and comes after launch.
- **J-pouch.** Normal frequency is higher than average, so everything is measured against the user's own baseline.
- **IBD-unclassified.** Defaults to the UC index (partial Mayo); switchable in Settings.
- **Late-night logging.** A configurable day-end time (default 4:00 AM) keeps a 1 AM entry on the right day.
- **Bad days and flares.** A quick log of 3–4 questions keeps logging possible when the user feels awful.
- **Menstrual cycle.** Optional cycle tracking, since many people notice symptom changes around their period.

## Scope

This table covers the iPhone app built in Phase 3. The desktop app in Phase 1 tries nearly all of it first (see Phases & build order for what it leaves out). A few things switch on at launch, and the website, Android, an IBS mode and a fuller ostomy mode come after.

| Area | Built in the iPhone app (Phase 3) | Switched on or reviewed at launch (Phase 5) | After launch |
| --- | --- | --- | --- |
| Logging | Text chat, press-to-talk voice, meal and stool photos, edit and backfill, offline quick log | — | — |
| Character | Remi with mood images, spoken replies, rename, other characters, upload your own (moderated) | Customization becomes premium | — |
| Score | Overall + five sub-scores; HBI, partial Mayo / PRO2, PUCAI and teen mode; basic ostomy handling | Weights tuned from test data; clinician review | Fuller ostomy mode |
| Trends | Core charts, Body signals charts, spotlight charts, calendar, Day view | — | — |
| Report | Live stats, daily summary, weekly report with Body signals, confidence-rated insights, food experiments, PDF sharing | Wording tuned from test feedback | — |
| Apple Health | Reads sleep, activity, heart, cycle and weight; writes GI symptoms and water | — | Google Health Connect, with Android |
| Medications | List, dose logging, adherence, start-or-change and wearing-off analyses, reminders | — | — |
| Supplements | Daily schedule, direct recommendations from a curated library, reminders | Library reviewed by a pharmacist or GI | — |
| Nutrition tab | Daily nutrients from USDA data, micronutrient flags | Becomes premium | — |
| Grocery list | Weekly list from tolerated foods, nearby stores and farms | — | — |
| Reminders | Daily reminder, end-of-day nudges, streaks, widget, weekly-report push | — | — |
| Safety | Alert rules (including Body signals), urgent card in chat, 988 handling | Clinician review of rules | — |
| Accounts and data | Email code and Sign in with Apple, age gate (13+), backup and restore, photo vault, app lock, export, account deletion | — | Multi-device sync, with the website |
| Platforms | iPhone, through TestFlight | App Store release | Website, Android |
| Money | Entitlement checks and RevenueCat paywall, switched off | Paywall switched on | — |
| Compliance | AI disclosure, security baseline | Full launch checklist | — |
| Test tooling | Debug menu (load synthetic data), "report a problem" button, usage and AI-cost logging | Hidden from public builds | — |

## App structure

The app has five bottom tabs and opens on Check-in, because logging is the main daily action. Settings sits behind a gear icon on the Score tab, since iPhone tab bars work best with five tabs or fewer.

| # | Tab | What it holds |
| --- | --- | --- |
| 1 | Check-in | The chat with the character, entry cards, quick-reply widgets, "Log a past day" |
| 2 | Score | The user's profile: daily score ring, five sub-score cards, clinical index card, alerts, streak, share |
| 3 | Trends | Charts over 7D / 30D / 90D / 1Y / All, calendar, AI spotlight charts |
| 4 | Report | Live stats strip, daily summary, latest weekly report, today's supplement schedule, report history, share |
| 5 | Nutrition | Daily nutrients, micronutrient flags, weekly trends, grocery list (open question 1) |
| — | Settings (gear icon) | Profile and health info, medications, Apple Health, notifications, character, privacy and data, units, about |

**Navigation rules**

- The tab bar is always visible except in the camera and the photo-confirmation sheet.
- Badges flag unread items: Score for a new alert, Report for a new weekly report.
- Tapping any dated item (chart point, calendar day, report finding) opens the **Day view**: every entry for that date, editable, with that day's score.
- The gear icon on the Score tab opens Settings.

## Onboarding & profile

Sign-up collects only what the first check-in and the score need, so a new user is chatting within about 3 minutes. The character gathers the rest over the first week (progressive profiling), and everything is editable in Settings.

**Sign-up flow**

1. **Welcome and AI disclosure.** "Remi is an AI companion, not a doctor." The user accepts the terms and medical disclaimer.
2. **Account.** Email with a one-time code, or Sign in with Apple.
3. **Basics.** First and last name, optional nickname (Remi uses it in place of the first name), date of birth (under 13 is blocked; 13–17 turns on teen mode), sex at birth (optional; used for nutrient reference values and cycle tracking), country (US only for now), state, city, ZIP, phone (optional). Timezone is detected automatically.
4. **Diagnosis.** Crohn's, UC, IBD-unclassified, or not sure; year diagnosed; ostomy or J-pouch (none, ileostomy, colostomy, J-pouch).
5. **Baseline.** "On a good day, how many bowel movements do you have?" The stool score and partial Mayo both depend on this.
6. **Medications.** Current IBD medications with dose and schedule, plus the last dose date for infusions or injections. Skippable.
7. **Reminder.** Daily check-in time (default 8:00 PM) and notification permission.
8. **Apple Health.** What Remi reads and why, then the iOS permission sheet. Skippable.
9. **Meet the character**, then the first check-in.

**Collected later by the character or in Settings:** allergies and intolerances, known trigger foods, any diet prescribed by a clinician (for example low-residue or low-FODMAP), disease location or extent, past surgeries, family health history, care-team contacts, and street address (optional; used to find nearby stores and farms for the grocery list).

## Check-in tab: the guided conversation

Check-in is a chat where the character asks about the user's day, turns each answer into structured entries, and keeps going until the day's core checklist is complete or the user stops.

### What a day's log captures

| Item | Details captured | Core or optional |
| --- | --- | --- |
| Bowel movements | Time, Bristol type 1–7 (user's rating), blood (none / streaks / obvious / blood only), urgency (none / some / had to rush / accident), mucus, woke from sleep, incomplete emptying, optional photo | Core: time, Bristol, blood, urgency |
| Meals and drinks | Time, items, rough portions, optional photo; water, caffeine, alcohol | Core: meals. Optional: drinks |
| Abdominal pain | Worst today (0–10), location, timing | Core |
| General well-being | Very well, slightly below par, poor, very poor, terrible (0–4) | Core |
| Medications | Each scheduled dose taken / missed / late; over-the-counter pain relievers (NSAIDs) | Core when a dose is due |
| Other symptoms | Fatigue (0–10); bloating, cramping, nausea, vomiting, appetite loss (none to severe, 0–3); fever; joint, eye or skin symptoms; mouth ulcers; perianal pain or drainage | Optional; asked on rotation and when relevant, with joint, eye, skin and perianal items at least weekly (for HBI) |
| Mood and stress | Mood (1–5), stress (0–10) | Optional |
| Sleep | Hours, quality (1–5) | Optional |
| Activity | Exercise minutes and type; how much symptoms limited activity | Optional (limit is core for teens with UC, for PUCAI) |
| Cycle | Period today, cycle day | Optional, if enabled |
| Notes | Free text | Optional |

Core items feed the score. The character must ask for each one before wrapping up, but the user can always answer "skip" or "don't remember."

### Conversation behavior

1. Opens with a short greeting tied to context ("Evening! Yesterday sounded rough. How's today been?").
2. Lets the user talk freely and extracts every entry it can from each message.
3. Shows each extracted entry as an inline **entry card** ("Breakfast · 2 eggs, toast · 8:10 AM") that the user can tap to edit or delete.
4. Asks for missing core items one at a time, using **quick-reply widgets** where tapping beats typing: an illustrated Bristol picker with labels, a 0–10 pain slider, the well-being scale, yes/no chips, time chips.
5. Clarifies instead of guessing: vague portions ("some pasta" → "About a cup, two cups, or a big bowl?"), unclear times, contradictions ("Earlier you said no blood. Should I update that?"), and unusual values ("12 bowel movements today, is that right?").
6. Gives brief, kind feedback: at most 2 tips per check-in, such as noticing a run of Type 4 stools. Deeper analysis lives in the Report.
7. Wraps up with a summary card of the day and "Anything else?" Closing the day triggers the score.

Tone rules are in The character; safety behavior is in Safety alerts.

### Logging during the day vs. at night

- One continuous chat thread; messages can arrive any time.
- Each entry is dated by when the event happened, not when it was typed: "last night's dinner" goes to yesterday.
- The day boundary is the user's day-end time (default 4:00 AM), so a 1 AM entry counts for the previous day.
- A quick mid-day message ("just had lunch") is logged with a one-line reply. The character only chases missing items when the user opens a full check-in or at the reminder.

### Closing the day

1. **Open:** entries accumulate.
2. **Closed by the user:** they confirm "that's everything" or tap "Wrap up today." The score is computed immediately.
3. **Auto-closed:** at day-end time if still open. Scored with whatever exists and tagged partial if core items are missing.
4. **Edited after close:** any edit or backfill recomputes that day's score, the streak and affected insights. The score shows "updated."

### Photos

**Meal photos.** The user snaps or picks a photo. The AI returns an ingredient list with estimated portions and nutrients (calories, protein, carbs, fat, fiber, sugar, sodium). A **Confirm meal** sheet lets the user fix items and portions. Only confirmed items count toward scores and analysis; unconfirmed meals stay "pending" and the character reminds once.

**Stool photos (optional).** The AI estimates a Bristol type and notes visible features (possible blood, mucus, undigested food, unusual color), each with a confidence level. The user still gives their own Bristol rating, and both are stored and shown side by side.

- Scoring uses the user's rating; the AI's rating is used only if the user gives none.
- If the two differ by 2 or more types, the character shows the Bristol chart and asks the user to double-check.
- Stool photos are blurred in the chat (tap to reveal). They're kept in a hidden photo vault so the user can show a doctor later. The vault sits in Settings behind Face ID or the passcode. Its photos never appear in the camera roll, charts or shared reports; the user can share one at a time from the vault.
- Color notes are observations, not conclusions ("looks darker than usual; iron supplements can cause this"). They raise a safety alert only after the user confirms.

### Voice input

Press and hold the mic to dictate: on-device speech recognition puts the transcript in the text box, so the user can review and edit it before sending. Remi can also read its replies aloud in its character voice, which the user turns on in Settings.

### Editing and backfilling

- Edit by tapping an entry card, from the Day view, or by telling the character ("Actually that was a Type 5").
- "Log a past day" opens the chat for any chosen date, with a banner showing which day is being logged.

### Offline mode

The AI needs a connection, so offline the character switches to a scripted **quick log**: fixed questions with the same widgets (bowel movements, pain, well-being, meals as free text, medications). Entries save on the phone. Free-text meals are queued, parsed by the AI once back online, and shown for confirmation. A banner says "Offline: Remi will catch up when you're back online."

### Acceptance criteria

- [ ] A full day (3 meals, 3 bowel movements, pain, well-being, medications) can be logged by chat in ≤ 5 minutes.
- [ ] Every extracted entry appears as an editable card in the same reply.
- [ ] The character asks for each missing core item before wrap-up and accepts "skip."
- [ ] "Last night's dinner" typed at 9 AM lands on the previous date.
- [ ] In airplane mode the quick log works; after reconnecting, entries sync and meals are parsed with no duplicates.
- [ ] Photo-estimated meal items count only after the user confirms them.

## The character

The app has one character at first: Remi, a round, cartoon gut-shaped mascot who shares the app's name (a nod to "remission"). Remi appears as a static avatar beside its messages, as the Check-in tab icon, and in reminders.

**Personality.** Warm, upbeat and a little playful. Curious about the user's day, never judgmental, quick to celebrate small wins, and calm and direct when something sounds serious.

**Tone rules**

- Calls the user by their nickname if they set one, otherwise their first name.
- Short messages: 1–3 sentences and one question at a time.
- Plain words; any medical term gets a few-word explanation.
- Light humor is fine, but never about symptoms, accidents or blood. Bathroom topics are discussed matter-of-factly.
- No guilt: "Tough food day, tomorrow's a fresh start," never "you ate badly."
- Always honest that it's an AI. It never claims to be a doctor or to know how the user feels.
- Emoji used sparingly; the user can turn them off.
- Teen mode (13–17): same character, simpler wording, and no alcohol questions unless the user brings it up.

**Art needed**

- Remi's avatar, the app icon, and a few still mood images for the widget and nudges (happy, waiting, sleepy, celebrating). No animation.
- An avatar, mood images and a voice for each extra character.

**Character customization**

- A character is data: name, avatar images, a short persona prompt covering voice and style only, and a voice for spoken replies.
- Users can rename Remi, pick another character, or upload their own image and name. Uploads pass an AI moderation check before use.
- Customization becomes premium at launch (see Monetization).
- The logging protocol, safety rules and medical limits live outside the persona. No character can change them.

## Score tab

The Score tab is the user's profile page. It shows a 0–100 daily score with a transparent breakdown, plus a clinical index estimate a GI doctor would recognize. Exact formulas are in Scoring specification.

**Layout, top to bottom**

1. Alert card, if any (see Safety alerts).
2. Score ring: the latest closed day's score, its band, and the change vs. the day before and vs. the 7-day average. If today is still open: "Finish today's check-in to see your score."
3. "Why it moved": the top 3 drivers in plain words ("3 fewer bowel movements than your average," "stress higher than usual").
4. Five sub-score cards (Symptoms, Stool, Feeling, Diet, Engagement), each with its value, a 14-day sparkline, and a tap-through to its components and points.
5. Clinical index card: HBI for Crohn's, partial Mayo and PRO2 for UC and IBD-U, or PUCAI for UC under 18. Each shows its activity band and the label "Estimate from your logs, not a clinical assessment."
6. Streak and logging consistency.
7. Share button: a score-card image or summary through the share sheet.

**Score bands**

| Score | Band |
| --- | --- |
| 80–100 | Thriving |
| 60–79 | Steady |
| 40–59 | Rough patch |
| 0–39 | Tough day |

Band colors are calm (no alarm red), and color is never the only signal.

**Rules**

- The score is computed when the day closes, by the user or automatically at day-end time.
- Days without a log have no score: a gap in the chart, not a zero.
- Partial days show a "partial" tag and their completeness percentage.
- Each score stores its formula version; if the formula changes, history is recomputed.
- Scores are private; they leave the app only through the share button.

**Acceptance criteria**

- [ ] Closing a day shows its score within 1 second, offline.
- [ ] Tapping a sub-score shows each component and its points.
- [ ] The clinical index card shows the right index for the user's diagnosis and age, and is hidden for ostomy users.
- [ ] Editing a past day updates that day's score, the 7-day average and the streak.

## Trends tab

Trends shows how the user's numbers move over time: a core set of charts every user gets, plus up to 3 "spotlight" charts the AI picks for that person each week.

**Core charts**

| Chart | What it shows | Form |
| --- | --- | --- |
| Overall score | Daily score and 7-day average, with band shading | Line |
| Sub-scores | All five on one screen | Small multiples |
| Bowel movements | Count per day vs. personal baseline | Bars + baseline line |
| Stool consistency | Each BM's Bristol type, ideal band (3–4) shaded | Dot plot |
| Abdominal pain | Worst pain per day (0–10) | Line |
| Blood | Days with blood, by level | Calendar strip |
| Clinical index | HBI / partial Mayo / PUCAI with activity bands | Line + bands |
| Food vs. symptoms | For each linked food: the outcome after eating it vs. other days | Paired bars |
| Medications | Doses, starts, stops and dose changes as markers on the score line | Annotated line |
| Calendar | Month grid colored by daily score | Calendar |
| Body signals | Apple Health resting heart rate, HRV, sleep and steps against the user's baseline, with symptom days marked | Line + baseline band |

**Behavior**

- Time ranges: 7D, 30D, 90D, 1Y, All. Default 30D.
- Tapping a point shows its value and links to that Day view.
- Annotations mark medication changes, user notes and alerts.
- A chart needs 3 or more logged days; before that, an empty state explains what's coming.

**Spotlight charts (AI-tailored)**

- The weekly analysis picks up to 3 charts from a fixed template library, such as "dairy vs. urgency 6–24 h later," "sleep hours vs. next-day pain," or "symptoms by day of infusion cycle," each with a one-line caption and its confidence label.
- The AI chooses templates and parameters only; it never writes chart code. That keeps every chart reliable and testable.
- Spotlights sit at the top of Trends.

## Report tab

The Report tab gives a plain-language read of the user's data: what's changing, which patterns are showing up, and what to try next. Its numbers update with every entry, while the AI-written parts refresh daily and weekly to control cost and avoid reacting to noise.

### Cadence

| Layer | Updates | Made by |
| --- | --- | --- |
| Live stats strip | Instantly, on every entry | App code (no AI) |
| Daily summary | When a day closes, and after edits to that day | AI, 3–5 sentences |
| Weekly report | Sunday evening, or after 7 newly logged days | AI, full report, plus a "report ready" push |
| Pattern insights | Weekly; food links appear only after 14 logged days | Statistics code; the AI writes the wording |

### Weekly report sections

1. **Summary:** 2–3 sentences on how the week went, with the average score and its change.
2. **Where things are heading:** a direction label for symptoms over 14 days (Improving, Stable, Worsening, Not enough data) and the numbers behind it.
3. **Patterns:** food, lifestyle and medication links, each with its confidence label and evidence line, plus "things we're watching" for early hints.
4. **Medications:** adherence, observations since starts or changes, and wearing-off patterns.
5. **Body signals:** Apple Health trends against the user's baseline, such as resting heart rate, sleep and activity, when connected.
6. **Recommendations:** 3–5 specific habit changes, each linked to the pattern it's based on, plus supplement recommendations (see Supplements).
7. **Worth discussing with your care team:** gentle prompts and questions to bring to the next appointment.
8. **Data quality:** days logged, completeness, and what would sharpen the analysis.

Footer on every report: "Generated by AI from your logs. Not medical advice."

### Direction rules

- **Improving:** the 14-day average score is at least 5 points above the previous 14 days, and the clinical index band is no worse.
- **Worsening:** at least 5 points below, or the clinical index is in a higher-activity band on 5 or more of the last 7 logged days.
- **Stable:** anything else.
- **Not enough data:** fewer than 7 logged days in either 14-day window.

### Recommendation rules

- Each recommendation cites a Possible or stronger insight, or a clear gap in the data (for example, water intake well under target).
- Examples: "Try 2 weeks without whole milk, then bring it back and log what happens." "Aim for 7 hours of sleep; your pain averaged 2 points higher after short nights."
- One food at a time, never a whole food group. Bigger diet changes come with "check with your GI or dietitian," because restrictive diets carry a malnutrition risk in IBD.

### Wording limits (hard rules)

- **Allowed:** symptom trends ("your symptoms have been worse for 2 weeks"), patterns with confidence labels, habit suggestions, "worth mentioning to your GI," and general guidance for people with IBD. For example, AGA guidance is to monitor vitamin D and iron in everyone with IBD, so "worth asking about at your next visit" is fine.
- **Not allowed:** diagnoses ("you're flaring," "your disease is progressing"), predictions, claims that a medication is or isn't working, and any suggestion to start, stop, skip or change a medication or dose. Supplement recommendations are the one exception: they are direct, come only from the curated library, and always end with the care-team note (see Supplements).
- Index band names such as "remission range" appear only with the "estimate" label.

### History and sharing

- Past reports are listed by week.
- Share: the user picks the date range and sections, and the app makes a PDF and opens the iOS share sheet (Mail, Messages, AirDrop, Files and others). Photos are never included.

### Acceptance criteria

- [ ] Every pattern in a report links to a stored insight record; a report citing an unknown insight is rejected and regenerated.
- [ ] The banned-phrase check runs on every AI report and chat reply.
- [ ] "Share" opens the native share sheet with the PDF attached.
- [ ] With fewer than 14 logged days, the Patterns section explains what's needed instead of showing food links.

## Insights & confidence ratings

Patterns are found by statistics code, not by the AI. The AI only explains findings the code produced, so it can't invent a correlation. Every insight carries a confidence label that reflects how much evidence is behind it.

### What gets tested

- **Exposures:** food tags (dairy/lactose, gluten/wheat, high-FODMAP groups, spicy, fried/high-fat, red meat, processed meat, ultra-processed, sugar alcohols and artificial sweeteners, caffeine, alcohol, carbonated drinks, raw vegetables, nuts/seeds/skins), specific foods eaten repeatedly (e.g., "pizza"), and lifestyle factors (sleep under 6 h, stress 7 or higher, missed medication dose, NSAID use, exercise, period days, meals after 9 PM), and Apple Health measures (short sleep, low overnight HRV, high resting heart rate, low step count).
- **Outcomes:** bowel movement count, Bristol distance from Type 4, urgency, blood, pain, bloating, stool sub-score, overall score.

### Delayed effects

Each exposure is tested in three windows after it happens, using meal and bowel movement timestamps:

| Window after exposure | Catches |
| --- | --- |
| 0–6 h | Fast reactions, such as urgency soon after a meal |
| 6–24 h | Next-day effects |
| 24–48 h | Slower effects |

Lifestyle factors also get a 48–72 h window. When times are missing, the code falls back to same day, next day, and the day after. Reports state the typical delay ("usually 6–24 hours later").

### Method (starting defaults)

1. **Detrend:** compare each outcome with the user's rolling 7-day median, so a flare doesn't make every food look guilty.
2. **Compare:** windows after the exposure vs. windows after comparable meals or days without it. Compute the effect size (difference in standard deviations) and consistency (% of exposures followed by a worse-than-usual outcome).
3. **Test:** a permutation test (2,000 shuffles) gives a p-value. A Benjamini–Hochberg correction across all tests in the run gives a q-value, which controls false alarms from testing many foods at once.
4. **Confounder check:** rerun without high-stress, short-sleep and missed-dose days.
5. **Replication:** the effect must point the same way in the first and second halves of the user's history.

### Confidence ladder

| Label | Shown as | Requirements (starting defaults) | Where it appears |
| --- | --- | --- | --- |
| Not enough data | — | Fewer than 14 logged days or 3 exposures | Hidden |
| Early hint | ●○○ | 3+ exposures; 60%+ consistency; effect ≥ 0.3 SD | "Things we're watching" only; no recommendations |
| Possible link | ●●○ | 5+ exposure and 5+ comparison windows; q < 0.20; effect ≥ 0.4 SD; 60%+ consistency | Patterns; can support a "try a break" suggestion |
| Likely link | ●●● | 8+ and 8+ windows; q < 0.10; effect ≥ 0.5 SD; 70%+ consistency; passes the confounder check and replication | Patterns, spotlight charts, the diet score's trigger list |
| Confirmed by you | ✓ | Symptoms returned when the food came back after a break (guided food experiments) | Patterns, marked confirmed |

Each insight shows an evidence line, for example: "Seen 9 times · usually 6–24 h later · urgency up about one level · holds after accounting for stress and sleep."

**Rules**

- Helpful links are reported too ("pain is lower after 7+ hours of sleep").
- Insights re-run weekly. One that falls below its tier for 2 runs in a row is downgraded; retired insights stay in history.
- All thresholds live in one config file and are tuned against the synthetic test users (see Building with Claude Code).

### Guided food experiments

An experiment is the only way to confirm a food link. When a food reaches Possible or higher, Remi can offer one: pause that food for 2 weeks, then bring it back for 3 days, logging as usual.

- One food at a time, never a whole food group.
- Not offered during an active Urgent or Contact alert, while the direction is Worsening, or for anything on the allergy list.
- The result marks the link "Confirmed by you" or "Not confirmed," and the weekly report explains why.
- Experiments that would cut a major food group come with "check with your GI or dietitian first."

## Apple Health

Remi reads sleep, activity, heart and cycle data from Apple Health on the iPhone, so reports and pattern analysis include signals the user never has to type. It's optional, and everything else works without it.

**How it connects.** Through HealthKit, inside the iPhone app. Apple Health has no web API: the data is stored encrypted on the phone, and only an app the user has granted permission can read it ([Apple Platform Security](https://support.apple.com/guide/security/protecting-access-to-users-health-data-sec88be9900f/web)). So Remi needs no separate API or MCP server for it. The app reads HealthKit with [`@kingstinct/react-native-healthkit`](https://github.com/kingstinct/react-native-healthkit), which works in an Expo development build (not Expo Go). The AI receives the resulting daily summaries the same way it receives everything else.

**What Remi reads**

| Apple Health data | How Remi uses it |
| --- | --- |
| Sleep (time asleep, stages) | Prefills sleep in the check-in for the user to confirm; short-sleep nights feed the pattern analysis |
| Resting heart rate, heart rate variability (Apple Watch) | Body signals trend against the user's own baseline |
| Steps, exercise minutes, workouts | Activity trend; exercise as a lifestyle factor in patterns |
| Respiratory rate, blood oxygen, sleeping wrist temperature (Apple Watch) | Extra body signals, shown when available |
| Weight | Weight trend; a drop of 5% or more in 30 days raises an alert |
| Menstrual cycle | Replaces manual cycle logging for users who track it in Health |
| Mindful minutes | Relaxation as a lifestyle factor in patterns |
| Water | Prefills water intake |

**What Remi writes (optional).** Logged GI symptoms (abdominal cramps, bloating, diarrhea, constipation, nausea) and water, so they appear in the Health app beside everything else.

**How the data flows**

1. The app reads HealthKit on the phone when it opens, and through background delivery when new data arrives.
2. It reduces samples to one daily summary per measure (for example minutes asleep, average resting heart rate, overnight HRV) and saves them in the local database.
3. Summaries sync to the server like any other entry. Raw samples never leave the phone, and the AI sees only daily summaries.
4. The insights engine treats Health measures as factors and outcomes, under the same confidence ladder as food.
5. The weekly report gains a Body signals section, and Trends gains Body signals charts.

**Body signals, not predictions.** The Mount Sinai study in The problem Remi solves links heart rate and HRV shifts to IBD flares. Remi shows those measures against the user's baseline ("resting heart rate 6 beats per minute above your usual for 5 days") and can raise a Watch alert. It never says a flare is coming, which keeps the no-prediction rule.

**Permissions and Apple's rules**

- Asked during onboarding with a plain explanation of what Remi reads and why. Skippable, and each data type can be turned off in iOS Settings.
- Apple doesn't allow HealthKit data to be used for advertising, and requires a privacy policy that covers health data ([Apple Platform Security](https://support.apple.com/guide/security/protecting-access-to-users-health-data-sec88be9900f/web)). Remi requests only the types in the table above.
- Settings shows which Health data Remi uses, with a link to the Health app's settings.

**Acceptance criteria**

- [ ] On a test week, daily summaries match the Health app's own totals for sleep, steps and resting heart rate.
- [ ] Denying permission leaves every other feature working, with no repeated prompts.
- [ ] No raw HealthKit sample is sent to the server or the AI.

Android's equivalent, Google Health Connect, arrives with the Android app after launch.

In the desktop prototype, Remi imports the Health app's export file instead of reading HealthKit (see Phase 1).

## Medications

Users keep a medication list, and the character logs doses from conversation. The analysis describes how symptoms move around medication events, and never advises changes.

**Tracking**

- Fields: name, class, dose and unit, route (oral, injection, infusion, rectal), schedule (daily, several times a day, every N days or weeks, as needed, taper), start date, end date, reason stopped.
- Classes: aminosalicylates (5-ASA), corticosteroids, immunomodulators, biologics, JAK inhibitors, S1P modulators, antibiotics, antidiarrheals, pain relievers (including NSAIDs), supplements (iron, vitamin D, B12), other.
- Dose log: taken, missed or late, from chat ("took my shot this morning") or a tap.
- A dose change creates a new record, so history stays intact.

**Analyses (code computes, the AI words them)**

| Analysis | How it works | Example wording |
| --- | --- | --- |
| Adherence | Doses taken ÷ doses scheduled, per medication, weekly | "You took 13 of 14 mesalamine doses this week." |
| Since a start or change | 14 days before vs. each 14-day window after, once a per-class "too early to tell" period has passed | "Since starting X 8 weeks ago, your average stool score went from 48 to 66." |
| Wearing-off pattern | For medications dosed every 7+ days: align days by position in the dosing cycle; compare the last quarter of the cycle with the middle half across 3+ cycles | "Your symptoms tend to rise in the last week before each infusion. Worth mentioning to your GI." |
| Missed-dose effect | Missed doses are tested as an exposure in the insights engine | "In the 2 days after missed doses, urgency was higher." |
| NSAID use | NSAID doses are tested as an exposure | "Pain-reliever days were followed by looser stools (early hint)." |

**Hard rules**

- Never recommend starting, stopping, skipping or changing a medication, dose or timing. Never say a medication "works" or "isn't working."
- Observations at Possible strength or higher end with a nudge to discuss them with the care team.
- The per-class "too early to tell" periods are config values, to be reviewed by a clinician before public launch.

## Supplements: schedule and recommendations

Remi gives direct supplement recommendations tied to the user's own patterns, plus a daily schedule for when to take each one. Every recommendation ends with a fixed note to check with the care team, because Remi is an AI and the decision stays with the user and their clinicians.

**Supplement schedule**

- Supplements live in the medication list (class "supplement") with dose, form and the reason taken.
- The app builds a daily timeline, shown as a "Today's supplements" card in the Report tab, from a curated timing-rules table: empty stomach or with food, morning or evening, and spacing from medications and other supplements.
- Example rules, to be reviewed by a pharmacist: activated charcoal and other binders at least 2 hours away from medications and other supplements; vitamin D with a meal that contains fat; iron apart from calcium, antacids, coffee and tea.
- Conflicts are flagged with a fix: "Your charcoal is 30 minutes after your mesalamine. Move it to 2:30 PM?" Users can also drag items to new times.
- Doses are logged like medication doses, from chat or a tap. Reminders come with medication reminders (see Notifications).

**Direct recommendations**

- Recommendations come only from a curated supplement library, never from free-form AI. Each entry lists the symptom pattern it's for, evidence level (limited, moderate, strong), cautions, interactions with medication classes, and timing rules.
- Code picks the recommendation when a recent symptom trend or a Possible-or-stronger pattern matches a library entry. The AI only words it, and it appears in the report and in chat.
- Example: "Your urgency has been higher this week. Try an activated charcoal binder, taken at least 2 hours away from your medications and other supplements. Evidence for this is limited."
- Each recommendation shows its evidence level and adds the supplement to the schedule with one tap.
- Amounts follow the product label or a dose the care team has set; Remi doesn't invent doses.
- Code appends the same closing note to every recommendation: "Check with your GI, pharmacist or dietitian before starting. Remi is an AI, not a medical professional."

**When Remi holds back**

- The supplement interacts with a medication on the user's list: Remi names the conflict and says to ask the pharmacist.
- An Urgent or Contact alert is active: the alert comes first, with no supplement advice beside it.
- The user has reported strictures or a past bowel blockage: no bulk-forming fiber.
- Iron, B12 and high-dose vitamin D: Remi recommends asking for a blood test first, in line with AGA monitoring advice.
- Users under 18: Remi frames it as a question for their doctor and parent.
- Black-stool alerts mention that charcoal, iron and bismuth can darken stool.

**Acceptance criteria**

- [ ] The schedule never places a binder within 2 hours of a medication without a visible conflict flag.
- [ ] Every recommendation maps to a library entry and ends with the closing note.
- [ ] No recommendation appears when a hold-back rule applies (unit tests per rule).

## Grocery list

Remi builds a weekly grocery list from foods the user's own data says they tolerate, with swaps for likely triggers and nearby places to buy them.

**How it's built**

- Code gathers the inputs: "safe foods" (eaten 3+ times with no negative link), helpful links, Possible and Likely triggers, allergies and intolerances, any prescribed diet, the Mediterranean-style food groups from the diet score, and the current symptom direction.
- The AI turns these into 20–40 items grouped by store section: produce, protein, dairy and alternatives, grains and bread, pantry, frozen, drinks.
- Each item has a one-line reason, such as "Eaten 12 times with no flare signs" or "Instead of regular milk (dairy is a Possible trigger)."
- **Flare mode:** when the direction is Worsening, or the user taps "Rough week," the list shifts to gentler options (cooked, peeled, lower-fiber) within any prescribed plan.
- Allergens and Likely triggers never appear. Foods from "things we're watching" appear only with a note.

**Nearby stores and farms**

- With the user's permission, the list suggests nearby grocery stores, farmers' markets and farms that fit it.
- Location comes from the ZIP code, or from the optional street address for closer matches. It's used only for this feature.
- The source of store and farm data is still to be chosen.

**Using it**

- Regenerated with each weekly report or on demand (at most once a day).
- Items can be checked off, added or removed. "Don't suggest again" is stored as a preference under the feedback rules.
- Share or export through the share sheet: Messages, Notes, Reminders, email.
- It lives inside the Nutrition tab for now (open question 1).

**Acceptance criteria**

- [ ] No allergen or Likely trigger ever appears on a list (unit test on the generated JSON).
- [ ] Every item carries a reason tied to the user's data or a stated preference.

## Safety alerts

Alerts never block logging. They appear as a pop-up card on the Score (profile) tab, and the most urgent tier also shows a one-line card in the chat, because someone in an emergency may never open their profile.

| Tier | Where it shows | Example triggers (initial rules) |
| --- | --- | --- |
| Urgent | Non-blocking card in the chat, pop-up on Score, and a push if the app is closed | Heavy bleeding or clots; any bleeding with fainting or dizziness; severe pain (8+/10) with vomiting, or with a swollen belly and no bowel movement or gas; fever with severe pain; can't keep fluids down; 6+ bloody bowel movements in a day with fever or a racing heart; PUCAI 65+ (teens) |
| Contact your care team | Pop-up on Score at next open, and in the report | Blood on 3 of the last 5 days; 6+ bloody bowel movements in a day; fever (100.4°F or higher) on 2+ days with GI symptoms; baseline + 5 or more bowel movements for 2 days; clinical index moderate or severe for 3 days; score under 40 on 5 of 7 days; no bowel movement for 3+ days with pain or bloating; black, tarry stool (the alert notes that iron, bismuth and activated charcoal can darken stool); new perianal pain, swelling or drainage; weight down 5% or more in 30 days (from Apple Health or logs) |
| Watch | Small card on Score, and in the report | Score 10+ points under the 14-day average for 3 days; 2+ missed doses in 7 days; a new symptom 3+ days running; under 6 h of sleep on 4 of 7 nights; resting heart rate 5+ beats per minute above the 30-day baseline on 5 of 7 days (Apple Watch) |

**Behavior**

- Rules run in app code on the phone after each entry and at day close, so they work offline.
- The AI can also flag free-text concerns that rules can't parse ("I fainted"). These map to the same rule list.
- Urgent cards say what to do in one or two lines ("This can be serious. Call your doctor now, or 911 if you feel faint.") with Call 911 and Call my GI buttons.
- The same alert doesn't repeat within 72 hours unless it gets worse.
- Users can respond "Got it," "I've contacted my doctor" or "Not relevant." Responses are recorded but never change the rules.
- If a user mentions self-harm or suicidal thoughts, the character responds with care and shows the 988 Suicide & Crisis Lifeline (call or text 988). For privacy, this doesn't create a profile pop-up.
- All rules and wording are first drafts, to be reviewed by a gastroenterologist before public launch.

## Feedback & personalization

Feedback personalizes what each user sees, within fixed bounds. It can never change safety behavior, scoring or evidence standards, so one user's judgment can't reshape how the product works.

Users can give feedback on any recommendation, insight, report or chat message: long-press, then thumbs up or down plus a reason.

| Reason | Effect |
| --- | --- |
| Already doing this | Hide that recommendation permanently |
| Tried it, didn't help | Hide it permanently; mention it in the next report |
| Not relevant to me | Hide for 30 days; lower that category's priority |
| Too hard right now | Hide for 30 days; suggest a smaller step next time |
| This seems wrong (insight) | Add a "You disagreed" tag; the insight keeps updating from data |
| Unsafe or inappropriate | Hide immediately; flag for developer review |
| Other (free text) | Goes to the developer review queue only |

**Style settings users control:** chattiness (brief, normal, chatty), humor on or off, emoji on or off, and how often optional questions come up.

**Locked, whatever the feedback:** safety rules and alerts, core checklist items (quick log can shorten them, nothing removes them), score formulas and weights, confidence thresholds, the medication rule, and disclaimers.

**Implementation:** preferences are stored as whitelisted keys and values and rendered into the prompt from templates. Free-text feedback is never inserted into prompts. This stops anyone from talking the AI out of its rules, on purpose or by accident.

## Notifications, nudges & streaks

Remi reminds users to log and gets more insistent as the evening runs out, the way Duolingo's owl does. The user sets how pushy Remi is, and no notification mentions symptoms on the lock screen.

| Notification | When | Default |
| --- | --- | --- |
| Daily check-in reminder | User-set time; skipped if today is already logged | On, 8:00 PM |
| End-of-day nudges from Remi | Up to 3, spaced between the reminder and the start of quiet hours; they stop the moment the user logs | On, Normal |
| Streak milestone | 3, 7, 14, 30, 60 and 100 days | On |
| Weekly report ready | When the weekly report is generated | On |
| Medication and supplement reminders | At each scheduled dose time; marked taken from the notification | Off until the user turns it on per medication |

Urgent safety alerts also push when the app is in the background (see Safety alerts).

**Nudges**

- Intensity setting: Off, Gentle (1 nudge), Normal (2) or Persistent (3).
- Each nudge is a little more insistent and stays playful: "Remi's still waiting to hear about your day," then "Remi is getting sleepy. Two minutes before bed?" then "Last call to keep your 12-day streak."
- Nudges soften on their own after a hard day: if yesterday scored under 40 or an alert is active, Remi sends one gentle message ("No pressure. A quick log is enough today.").
- Nudges are local notifications scheduled on the phone, so they work offline, and they're cancelled when the day's check-in closes.

**Rules**

- Lock-screen text stays neutral, urgent alerts included: "Remi is ready for your check-in" or "Please open Remi," never anything about stool or blood.
- Quiet hours (default 10 PM–7 AM) hold everything except Urgent alerts.
- Weekly-report pushes come from the server.

**Widget**

- A Home Screen and Lock Screen widget shows Remi's mood, the streak, and whether today is logged. Tapping it opens Check-in.
- Remi's mood follows the day: happy once logged, waiting in the evening, sleepy near quiet hours.
- The widget never shows health data.
- It's a native WidgetKit extension written in Swift, so it needs an Expo development build.

**Streaks**

- A day counts if it closes with at least half the core checklist done, so a short log on a bad day still counts.
- One automatic rest day per 7 days keeps a streak alive through a missed day.
- Streak messages celebrate and never shame.

## Settings, sharing, export & deletion

Settings holds everything the user can change; sharing, export and account deletion all live here or behind share buttons and use standard iOS patterns.

| Section | Contents |
| --- | --- |
| Profile | Name, nickname, birthday, contact info, optional address, timezone |
| Health profile | Diagnosis, ostomy or J-pouch, baseline bowel movements, allergies and intolerances, trigger foods, prescribed diet, surgeries, family history |
| Medications | List, schedules, dose history |
| Care team | GI and other contacts, used for sharing and Call my GI |
| Character | Rename Remi, choose another character, upload your own, spoken replies on or off |
| Check-in | Day-end time, chattiness, humor, emoji, optional-question frequency |
| Notifications | Each notification on or off, reminder time, nudge intensity, quiet hours |
| Privacy & security | Face ID / passcode app lock; hidden photo vault for stool photos; meal photo retention |
| Data | Export my data; delete my account |
| Units | US (°F, lb, fl oz) or metric |
| About | How Remi uses AI, medical disclaimer, terms, privacy policy, version, send feedback |
| Apple Health | Which Health data Remi reads and writes, last sync time, link to the Health app's settings |

**Sharing**

- Shareable: the weekly report (PDF), a summary for any date range (PDF), the score card (image), any chart (image).
- Every share uses the native iOS share sheet: Mail, Messages, AirDrop, WhatsApp, Files and more.
- Before sharing a PDF, the user picks the date range and sections. Photos are never included.

**Export.** One tap builds a ZIP with a CSV per data type, a full JSON export and a PDF summary, delivered through the share sheet.

**Account deletion.** In-app, confirmed by typing DELETE. It signs the user out everywhere, wipes data on the phone, and removes server data and photos at once, with backups purged within 30 days.

## Nutrition tab and monetization

Every confirmed meal item is stored with an estimated portion in grams, food tags and nutrients, so the Nutrition tab works from the first logged meal.

**Nutrition tab**

- Daily totals: calories, protein, carbs, fat, fiber, sugar, sodium.
- IBD-relevant micronutrients compared with age and sex reference values: iron, vitamin D, B12, folate, calcium, zinc, magnesium, potassium. AGA guidance is to monitor vitamin D and iron in everyone with IBD, and B12 after ileal disease or surgery.
- Weekly trends and gentle flags, such as protein low on most days, or fiber out of line with a prescribed low-residue plan.
- Nutrient values come from the USDA FoodData Central database, matched to the foods the AI identifies. AI estimates are replaced with database values once matched.

**Monetization**

- Free during the private test.
- At launch, premium covers the Nutrition tab and character customization (renaming Remi, other characters, uploads). Core logging, scores, reports, Apple Health and safety features stay free.
- Every gated feature checks an entitlement (`nutrition`, `characters`) that returns true for everyone until launch. The RevenueCat paywall is built in Phase 3 and switched on at launch.

## Technical architecture

Remi is local-first: the phone's database is the source of truth, Supabase is the sync target and server, and every AI call goes through server functions.

```mermaid
flowchart TB
  subgraph Phone["iPhone app (Expo) - works offline"]
    UI["Screens and chat<br/>Check-in, Score, Trends, Report, Nutrition<br/>Reads Apple Health (HealthKit)"]
    DB["Local database (SQLite)<br/>Every entry saved here first<br/>Scores + alerts computed here by the shared core"]
    OB["Sync outbox<br/>Pushes entries, pulls reports; retries"]
    UI <--> DB
    DB --> OB
  end
  subgraph Server["Supabase (server)"]
    AI["AI functions<br/>chat-turn, analyze-photo<br/>Validate entries; hold the Claude API key"]
    JOBS["Scheduled jobs<br/>Insights statistics; daily + weekly reports<br/>Same shared core code"]
    PG["Postgres + storage<br/>Row-level security; private photo buckets<br/>Auth: email code, Apple"]
    JOBS <--> PG
  end
  subgraph Outside["Outside services"]
    CL["Claude API<br/>Conversation, photo analysis, report wording"]
    PUSH["Push notifications<br/>Expo Push to Apple (APNs)"]
  end
  UI <-->|"messages + photos / reply + validated entries"| AI
  OB <-->|"sync when online"| PG
  AI <-->|"chat + photo analysis"| CL
  JOBS <-->|"report wording"| CL
  JOBS -->|"report ready"| PUSH
```

The outbox syncs the phone's database with Postgres whenever there's a connection. Chat turns and photos go to server functions, which call Claude and return validated entries for the phone to save.

**Key decisions**

- **Local-first data.** Every write goes to SQLite plus an outbox. What the user enters flows from the phone to the server, and what the server makes (reports, insights) flows back, so the two never conflict. Signing in on a new phone restores everything. True multi-device sync waits for the website, after launch.
- **One shared core.** Scoring, clinical indices, alert rules and insight statistics live in one TypeScript package used by both the app and the server.
- **AI only on the server.** The Claude API key never ships in the app, and server functions validate every AI tool call before anything reaches the phone. They also read the user's profile and photos from Postgres and storage.
- **Scheduled jobs.** Insight runs nightly; the weekly report runs Sunday evening through the batch API, then a push says it's ready.
- **On the phone.** Speech-to-text, reminder notifications and Apple Health reads run on the device, so they work offline.
- **Crash reporting.** Sentry, with health data scrubbed.
- **Outside data.** USDA FoodData Central feeds the Nutrition tab; Google Health Connect joins with the Android app after launch.

## Data model

Postgres (Supabase) mirrors a SQLite database on the phone, table for table.

**Conventions for every user table**

- `id` is a UUID created on the device, so offline entries never collide.
- `user_id`, `created_at`, `updated_at`, and `deleted_at` (soft delete, so deletions sync).
- Row-level security: users can read and write only their own rows.
- Times are stored in UTC, plus a `log_date`: the user's local date after the day-end rule.
- Values are stored in metric (ml, °C, kg, g) and converted for display.

| Table | Purpose | Key fields |
| --- | --- | --- |
| profiles | Identity and preferences | first_name, last_name, nickname, dob, sex_at_birth, phone, country, state, city, zip, address (optional), timezone, day_end_time, units |
| health_profiles | Disease context | diagnosis (cd / uc / ibd_u / unsure), diagnosis_year, ostomy_status, baseline_bm_per_day, prescribed_diet, allergies[], intolerances[], trigger_foods[], surgeries[], family_history[] |
| care_contacts | Care team | name, role, phone, email |
| medications | Medication list | name, class, dose, unit, route, schedule (JSON), start_date, end_date, stop_reason |
| medication_doses | Dose log | medication_id, scheduled_for, taken_at, status (taken / missed / late) |
| conversations, messages | Chat history | role, content, attachments, log_date, created_at |
| daily_logs | One row per day | log_date, status (open / closed / auto_closed), core_completeness, closed_at |
| bowel_movements | Each bowel movement | occurred_at, bristol_user, bristol_ai, ai_confidence, blood (none / streaks / obvious / blood_only), urgency (0–3), mucus, woke_from_sleep, incomplete, photo_id, ai_notes |
| meals, meal_items | Food | eaten_at, meal_type, source (text / voice / photo), confirmed; items: name, grams, tags[], texture, nutrients (JSON), nutrient_source (ai_estimate / usda), fdc_id |
| symptoms | Non-stool symptoms | occurred_at or log_date, type, severity (0–10 or 0–3), notes |
| daily_wellbeing | How the user feels | general_wellbeing (0–4), mood (1–5), stress (0–10), sleep_hours, sleep_quality (1–5), activity_limit (0–2) |
| lifestyle | Habits and vitals | water_ml, caffeine_servings, alcohol_drinks, exercise_min, exercise_type, period, temperature_c, weight_kg |
| daily_scores | Scores | overall, symptoms, stool, feeling, diet, engagement, hbi, partial_mayo, mayo_pro2, pucai, band, completeness, drivers (JSON), formula_version |
| insights | Patterns | type, exposure, outcome, lag_window, effect_size, consistency, n_exposed, n_comparison, q_value, tier, status, user_disagreed |
| reports | Daily and weekly reports | type, period_start, period_end, content (JSON sections), model, prompt_version |
| recommendations | Report suggestions | report_id, text, category, insight_ids[], hidden_until |
| alerts | Safety alerts | tier, rule_id, message, source_entry_ids[], triggered_at, seen_at, response |
| feedback | User feedback | target_type, target_id, rating, reason, free_text |
| user_preferences | Whitelisted personalization | key, value |
| characters | Character catalog | name, avatar, persona_prompt, is_default, entitlement |
| photos | Meal and stool images | kind, storage_path, in_vault, deleted_at |
| streaks | Streak state | current, longest, rest_days_used, last_counted_date |
| entitlements | Feature access | feature, granted (true for everyone until premium arrives) |
| supplement_library | Curated supplement facts (shared, not per user) | name, uses[], evidence_level, cautions[], interacting_classes[], timing (empty_stomach / with_food / with_fat), spacing_hours, reviewed_by |
| supplement_schedule | The user's daily supplement timeline | medication_id, time_of_day, anchor (wake / meal / bedtime), user_set, conflict_flags[] |
| grocery_lists | Weekly grocery lists | week_start, mode (normal / flare / starter), items (JSON: name, section, reason, insight_ids, checked), model, prompt_version |
| ai_usage | AI cost tracking for the private test | function, model, input_tokens, output_tokens, created_at |
| health_daily | One Apple Health summary per day | log_date, sleep_min, sleep_stages (JSON), resting_hr, hrv_ms, steps, exercise_min, workouts (JSON), respiratory_rate, spo2, wrist_temp_delta_c, weight_kg, mindful_min, water_ml, cycle_day, source_devices[] |
| food_experiments | Guided food experiments | food_tag_or_item, insight_id, phase (pause / reintroduce / done), started_on, result (confirmed / not_confirmed / stopped) |

## AI system design

The AI does three jobs: conversation, photo analysis and report writing. All numbers (scores, statistics, alerts) come from deterministic code that can be unit-tested.

### Calls and models

| Job | Server function | Default model | Output |
| --- | --- | --- | --- |
| Check-in turn | `chat-turn` | `claude-sonnet-5-5` | Reply text + tool calls that log entries |
| Meal or stool photo | `analyze-photo` | `claude-sonnet-5-5` (vision) | Structured JSON |
| Daily summary | `daily-summary` | `claude-haiku-5-5` | Structured JSON |
| Weekly report and spotlight picks | `weekly-report` | `claude-sonnet-5-5`, via the Message Batches API | Structured JSON |
| Offline meal backlog | `parse-queued` | `claude-haiku-5-5` | Structured JSON |
| Weekly grocery list | `grocery-list` | `claude-haiku-5-5` | Structured JSON |
| Character upload check | `moderate-upload` | `claude-haiku-5-5` (vision) | Pass or fail, with a reason |

Models are set in one config file. Use the cheapest model that passes the eval suite.

### Check-in turn pipeline

1. The app sends the new message (and any photo IDs), today's entries, and the local time.
2. The server adds the profile summary, a brief of the last 3 days, user preferences, and the "still missing" checklist computed by code.
3. The prompt is: cached system prompt (logging protocol, safety rules, medical limits) + cached character persona + user context + today's conversation.
4. Claude replies and calls logging tools: `log_bowel_movement`, `log_meal`, `log_symptom`, `log_wellbeing`, `log_lifestyle`, `log_medication_dose`, `update_entry`, `delete_entry`, `show_widget` (Bristol picker, slider, scale, chips), `close_day`, `flag_safety_concern`.
5. The server validates every tool call against shared zod schemas. Invalid calls go back to Claude as tool errors to fix.
6. The app receives the reply and validated entries, writes them to the phone's database (then sync), and renders entry cards and widgets.

### Report generation

- Code builds the input: a JSON bundle with score and index series, insights with IDs, medication analyses, Apple Health daily summaries, alerts and data quality.
- Output uses structured outputs (a JSON schema with one field per report section).
- A validator checks that every cited insight ID exists and every number matches the bundle. A banned-phrase check catches wording like "stop taking," "increase your dose," "you are in remission" or "diagnos." On failure: one retry, then a plain template.

### Cost controls

- Prompt caching for the system prompt and persona.
- Only today's conversation is sent; earlier turns are summarized.
- Statistics never call the AI.
- Weekly reports run through the asynchronous, discounted batch API.
- Per-user limits (for example 150 chat turns a day) and a cap on output tokens per call.

### Privacy

- No last name, address, phone, email or birthday goes to the AI: only age in years and the user's nickname or first name.
- Photos are resized to about 1,500 px, stripped of location metadata, and sent only for analysis.
- The Claude API key lives only in server secrets.

### Prompts and evals

- Prompts are versioned files in the repo, and every AI output stores its model and prompt version.
- The eval suite (`npm run eval`) has about 50 scripted conversations with expected entries. It checks extraction accuracy, follow-up on missing items, safety triggers and banned phrases. Run it before any prompt or model change.

### AI disclosure

Onboarding, the chat header ("AI companion") and Settings all state that the character is an AI, not a medical professional.

## Scoring specification

One shared TypeScript module computes every score, on the phone at day close (so it works offline) and on the server for reports. Every number below is a starting default kept in a config file, to be tuned with real data and reviewed by a clinician before launch.

### Overall score

```latex
\text{Overall} = \frac{\sum_i w_i \, S_i}{\sum_i w_i}
```

The sum runs over the sub-scores available that day, so a missing Diet score (no meals logged) re-weights the rest instead of counting as zero.

| Sub-score (S) | Weight (w) |
| --- | --- |
| Symptoms | 25 |
| Stool | 25 |
| Feeling | 20 |
| Diet | 20 |
| Engagement | 10 |

- A day needs Stool, Symptoms and Feeling to get a score. The result is rounded to a whole number.
- "Why it moved" compares each component's weighted points with the user's 7-day average and shows the 3 biggest differences.

### Stool (0–100)

Stool = 100 − (F + C + B + U + M + N), floored at 0.

| Component | Rule | Max points |
| --- | --- | --- |
| F: frequency | Bowel movements above personal baseline: 0 → 0; 1–2 → 10; 3–4 → 20; 5+ → 30 | 30 |
| C: consistency | Average per bowel movement: Type 3–4 → 0; Type 2 or 5 → 8; Type 1 or 6 → 15; Type 7 → 25 | 25 |
| B: blood | Worst of the day: none 0; streaks 10; obvious 20; blood only 30 | 30 |
| U: urgency | Worst of the day: none 0; some 5; had to rush 10; accident 15 | 15 |
| M: mucus | Any → 5 | 5 |
| N: night | Any bowel movement that woke the user → 5 | 5 |

On a day with zero bowel movements, F and C are 0. If there has been none for 3+ days and the baseline is 1 or more a day, C = 10.

### Symptoms (0–100)

Symptoms = 100 × (1 − points ÷ max points of the items logged). An explicit "none" counts as logged.

| Item | Points | Max |
| --- | --- | --- |
| Abdominal pain, worst of day (0–10), required | 4 × pain | 40 |
| Fatigue (0–10) | 2 × fatigue | 20 |
| Other GI group: bloating, cramping, nausea, vomiting, appetite loss (0–3 each) | (sum ÷ 15) × 20 | 20 |
| Fever (100.4°F / 38.0°C or higher) | 10 | 10 |
| Extraintestinal or perianal: joints, eyes, skin, mouth ulcers, perianal | 5 each | 10 |

### Feeling (0–100)

A weighted average of the items logged, each mapped to 0–100:

| Item | Mapping to 0–100 | Weight |
| --- | --- | --- |
| General well-being (0–4), required | 100, 75, 50, 25, 0 | 40% |
| Mood (1–5) | (mood − 1) × 25 | 25% |
| Sleep quality (1–5) | (quality − 1) × 25 | 20% |
| Stress (0–10) | (10 − stress) × 10 | 15% |

### Diet (0–100)

Starts at 50 and uses only confirmed meal items' tags; floored at 0, capped at 100. The positive side follows the AGA's advice of a Mediterranean-style diet for people with IBD, limiting ultra-processed foods and added sugar; it also notes that less red and processed meat may reduce UC flares.

| Rule | Points |
| --- | --- |
| Each food group eaten: vegetables, fruits, whole grains, legumes, fish/seafood, healthy fats (olive oil, nuts, seeds, avocado), lean protein, fermented dairy | +6 each, max +30 |
| Water at or above the daily target (default 64 fl oz) / at least half of it | +10 / +5 |
| Regular meals: 3+ eating occasions spread across the day | +10 |
| Ultra-processed item | −5 each, max −20 |
| Red or processed meat serving | −5 each, max −10 |
| Sugary drink or dessert | −5 each, max −10 |
| Alcoholic drink | −5 each, max −15 |
| Personal trigger food (user-listed, or a Likely link) | −10 each, max −20 |
| Item outside a clinician-prescribed diet | −5 each, max −15 |

If the user follows a prescribed low-fiber or low-residue plan, the produce, grain and legume groups count only in forms the plan allows (the AI tags texture: raw, cooked, peeled, pureed).

### Engagement (0–100)

Engagement = 70 × (days logged in the last 7 ÷ 7) + 30 × today's core completeness. A closed day with the full core checklist counts 1; a partial day (at least half the core) counts 0.5.

### Clinical index estimates (patient-reported)

Each is labeled "Estimate from your logs, not a clinical assessment" and hidden for ostomy users.

| Index | Who | Items, from the logs | Bands |
| --- | --- | --- | --- |
| Harvey-Bradshaw Index (HBI), daily | Crohn's | Well-being 0–4; pain 0–3 (worst pain 0 → 0, 1–3 → 1, 4–6 → 2, 7–10 → 3); 1 point per liquid or soft stool (Bristol 6–7); abdominal mass needs a clinician exam, so it scores 0; 1 point per complication reported in the last 7 days (joint pain, eye inflammation, erythema nodosum, mouth ulcers, pyoderma gangrenosum, anal fissure, new fistula, abscess) | Under 5 remission; 5–7 mild; 8–16 moderate; over 16 severe |
| Partial Mayo (estimated), 3-day | UC, IBD-U | Stool frequency vs. baseline 0–3 (normal 0; 1–2 more 1; 3–4 more 2; 5+ more 3); rectal bleeding 0–3 (none 0; blood in under half of stools 1; in half or more 2; any blood-only 3); the physician's global assessment is replaced by the user's well-being (0 → 0, 1 → 1, 2 → 2, 3–4 → 3). Stool and bleeding are averaged over the last 3 days (needs 2 of 3 logged) | 0–1 remission; 2–4 mild; 5–6 moderate; 7–9 severe |
| Mayo PRO2 | UC, IBD-U | Stool frequency + rectal bleeding subscores (0–6) | Shown as a number; "remission range" when stool is 1 or less and bleeding is 0 |
| PUCAI, daily | UC, under 18 | Pain, asked in PUCAI wording (none 0; can be ignored 5; can't be ignored 10); bleeding (none 0; small amount in under half of stools 10; small amount in most 20; large amount 30; from the app's levels: blood in under half of stools 10, in half or more 20, any blood-only 30); consistency of most stools (Bristol 1–4 formed 0; 5–6 partly formed 5; 7 unformed 10); stools per 24 h (0–2: 0; 3–5: 5; 6–8: 10; over 8: 15); stools that woke the user 10; activity limit (none 0; some 5; most activity not possible 10) | Under 10 remission; 10–34 mild; 35–64 moderate; 65+ severe |

Teens with Crohn's see HBI with a note, because the pediatric Crohn's index (PCDAI) needs lab tests and a physical exam.

## Non-functional requirements

The app must never lose an entry, must work offline for everything except AI features, and must treat health data as sensitive from day one, even before public launch.

| Area | Requirement |
| --- | --- |
| Offline | Logging, editing, Score, Trends and the latest report all work with no connection |
| Sync | Outbox with retries and backoff; idempotent upserts by ID; soft deletes; full restore when signing in on a new phone |
| Speed | Chat reply starts streaming within about 2.5 s on a good connection; score in under 1 s at day close; 90-day charts render in under 0.5 s |
| Security | Row-level security on every table; private storage buckets with short-lived signed URLs; API keys only on the server; optional Face ID / passcode lock; no health data in logs, analytics or crash reports |
| Privacy | Collect only what a feature uses; neutral notification text; location metadata stripped from photos; no direct identifiers sent to the AI; raw Apple Health samples stay on the phone |
| Accessibility | Dynamic Type; VoiceOver labels, with text summaries for charts; WCAG AA contrast; color never the only signal; haptics on key actions |
| Platforms | iPhone first, on the current and previous major iOS versions; Android builds from the same code but isn't polished until after launch |
| Locale | US English; US units by default with a metric toggle |
| Age | 13+ via a date-of-birth gate; 13–17 get teen mode |
| Reliability | Crash-free sessions ≥ 99.5%; AI failures degrade gracefully ("I couldn't reach my brain just now. Your entries are saved.") |

## Phases & build order

Remi starts as a desktop app on your Mac, built and installed through Claude, so you can test and refine the ideas before anything is built for the iPhone. The iPhone app and the App Store launch follow once the ideas hold up.

```mermaid
flowchart LR
  P1["1 Desktop app<br/>Built in Claude, installed on your Mac"] -->|"Gate: desktop app works"| P2["2 Test and refine<br/>You, daily, 4 to 6 weeks"]
  P2 -->|"Gate: test criteria met"| P3["3 iPhone build<br/>Playbook, then steps M0 to M10 in Claude Code"]
  P3 -->|"Gate: iPhone app on TestFlight"| P4["4 iPhone test<br/>You + a friend, 2 to 3 weeks"]
  P4 -->|"Gate: phone test passed"| P5["5 Launch<br/>Legal checklist, paywall on, App Store"]
```

The desktop app is a prototype for you to learn from, not the product. What launches is still the iPhone app.

### How Remi gets built

- **Phase 1, desktop app:** Claude builds Remi as an artifact in a chat, and you install it with "Install as app" from the artifact's Share menu. It gets its own window and icon on your Mac, uses your Claude account (no API key, no code to write), and changes to the artifact update the installed app ([Claude Help Center](https://support.claude.com/en/articles/18516354-install-an-artifact-as-an-app)).
- **Phase 3, iPhone app:** Claude Code on your Mac builds the Expo (React Native) app and its Supabase backend. Apple Health, the camera, push notifications, the widget, offline logging and the App Store all need a real iPhone app, which Install as app can't make: it isn't available on mobile.
- **You'll need:** for Phase 1, only the Claude desktop app on your Mac. For Phase 3, a Mac with Xcode, the Apple Developer Program (for TestFlight and the App Store), an iPhone, and Expo, Supabase and Anthropic API accounts.

### Phase 1: Desktop app

The desktop app tries nearly every idea in this PRD on your Mac, laid out as a dashboard. A sidebar replaces the bottom tabs: Dashboard (today's score, sub-scores, alerts and a 14-day chart), Check-in, Trends, Report and Nutrition, with Settings behind a gear icon. Remi's chat stays docked on the right of the dashboard.

| Feature | In the desktop app |
| --- | --- |
| Check-in chat with Remi | The same guided conversation, entry cards and follow-ups, with Claude answering through your account |
| Voice | Dictation into the chat box; Remi can read replies aloud |
| Meal and stool photos | Drag in or upload photos from your phone; the same AI analysis and confirm sheet; stool photos kept in a hidden vault |
| Score, sub-scores, HBI, partial Mayo, PUCAI | The same formulas |
| Trends and Day view | The same charts, sized for a desktop window |
| Report, insights, food experiments | The same; the weekly report runs on Sunday when the app is open, or on demand |
| Medications and supplements | The same lists, schedule, recommendations and analyses |
| Nutrition tab and grocery list | The same, without nearby stores and farms |
| Apple Health | No live connection, because a Mac can't read HealthKit. You export your data from the Health app on your iPhone (profile picture, then Export All Health Data) and drop the file in; Remi builds the same daily summaries from it |
| Reminders | Desktop notifications for the daily reminder and nudges, while the app is running |
| Safety alerts | The same rules, shown in the app |
| Your data | Saved in the artifact's database under your Claude account; an export button saves everything as JSON and CSV, so it can move into the iPhone app later |

**Not in the desktop app:** the iPhone widget, reminders while the app is closed, offline logging, live Apple Health sync, character customization, and the App Store.

**Limits to know**

- An installed app opens only when you're online and signed in to the Claude desktop app ([Claude Help Center](https://support.claude.com/en/articles/18516354-install-an-artifact-as-an-app)).
- Building the app and every request it makes to Claude count toward your Claude plan's usage limits. The app shows a daily usage count so you can tell whether daily logging fits your plan.
- Logging happens at your computer, so most check-ins will be end-of-day. That's a useful test of whether evening recall is good enough.
- Install as app isn't covered by zero data retention and isn't offered to HIPAA-ready organizations. That's fine for testing on yourself; tell anyone else what's stored before they log health data.
- Remi needs only the notifications permission, never full access to your computer.

**Build steps (with Claude, in chat)**

1. **D1: Shell and profile.** Dashboard layout, sidebar, database, onboarding, Settings, medications and supplements list.
2. **D2: Check-in chat.** Guided conversation, extraction into entries, entry cards, quick-reply widgets, day close, editing and backfill, dictation.
3. **D3: Scores and alerts.** Scoring, clinical indices, the Dashboard's score panel, alert rules.
4. **D4: Trends.** Core charts, Body signals charts, calendar, Day view.
5. **D5: Insights and reports.** Pattern statistics, confidence ladder, daily and weekly reports, medication analyses, supplements, food experiments, PDF export.
6. **D6: Photos and nutrition.** Meal and stool photos, the vault, the Nutrition tab, the grocery list.
7. **D7: Apple Health import, reminders, export.** Health export parsing, desktop notifications and nudges, data export, Install as app.

**Gate:** installed on your Mac, and a full day logs end to end.

### Phase 2: Test and refine

- **Who:** you; your friend too if they have the Claude desktop app and their own Claude account (open question 8).
- **How long:** 4 to 6 weeks of daily logging. Food links need 14 logged days, and the weekly report needs a few cycles to judge.
- **Rhythm:** each week, note what felt wrong and ask Claude to change the app. The installed app updates with the artifact, so fixes show up the same day.
- **What to decide:** score weights, check-in length and flow, which charts and report sections earn their place, Remi's tone, supplement wording, and whether Apple Health data adds anything.

**Gate (proposed exit criteria)**

- [ ] You logged 5+ days a week for 4 weeks.
- [ ] Fewer than 1 in 10 AI-created entries needed a correction.
- [ ] Every alert that fired was reviewed by hand and judged correct.
- [ ] At least three weekly reports were accurate and useful.
- [ ] Daily AI usage fits within your Claude plan.
- [ ] A written list of PRD changes, folded into the next draft before the iPhone build starts.

### Phase 3: iPhone build

The desktop app's prompts, scoring rules and test findings carry into the iPhone app; the code is rebuilt for the phone with Claude Code. It starts with a playbook: a document of ready-to-paste Claude Code prompts, written once the desktop test has settled the PRD.

- One chapter per build step (M0–M10), each with four prompts: a kickoff (what to read, the goal, the "done when" test), a "show me the plan before coding" checkpoint, a verification (run the tests and evals, demo on the phone), and a wrap-up (update CLAUDE.md, commit).
- Reusable prompts for later phases: turning a tester's bug report into a fix (Phase 4), and one per launch checklist item (Phase 5).
- A setup checklist before the first prompt: the accounts and devices above, plus Remi's avatar, mood images and app icon.
- **Gate:** playbook written and setup done.

**Build steps.** Eleven steps, in order, each ending with a working build. Install each build on your iPhone from M3 on and use it daily.

1. **M0: Foundations.** Expo app with the tabs and design tokens; Supabase project; email-code sign-in and Sign in with Apple; database schema with row-level security; on-phone SQLite with outbox backup and restore; synthetic data seeder; debug menu. *Done when:* an entry made in airplane mode reaches the server after reconnecting, and a seeded 90-day user loads.
2. **M1: Onboarding and profile.** Age gate and teen mode, diagnosis (including ostomy), medications and supplements, the Apple Health permission screen. *Done when:* a new user finishes onboarding in about 3 minutes and can edit everything in Settings.
3. **M2: Check-in chat.** Tool-based extraction, entry cards, quick-reply widgets, missing-item follow-ups, past-day logging, editing, day close, offline quick log, press-to-talk voice, the urgent safety card. *Done when:* the eval suite scores 90%+ field accuracy.
4. **M3: Scores and alerts.** Scoring module, HBI, partial Mayo, PUCAI, basic ostomy handling, Score tab, on-device alert rules. *Done when:* golden-file tests pass and the Score tab explains every point. Your first TestFlight build for daily use.
5. **M4: Apple Health.** HealthKit reads and writes, daily summaries, background delivery, Body signals alert rules. *Done when:* a week of your real Health data matches the Health app's totals, and turning permission off leaves the app working.
6. **M5: Trends.** Core charts, Body signals charts, calendar, Day view, spotlight charts. *Done when:* every chart renders the seeded user's 90 days and taps through to the right day.
7. **M6: Insights and reports.** Statistics engine (food, lifestyle and Health measures), confidence ladder, daily summary, weekly report, medication analyses, supplement schedule and recommendations, guided food experiments, PDF sharing. *Done when:* the planted links in the synthetic data are found at the right tier, and the no-effect user shows no Likely links.
8. **M7: Photos, Nutrition tab and grocery list.** Meal and stool photo flows, the photo vault, USDA nutrient matching, the Nutrition tab, the grocery list with nearby stores. *Done when:* a photographed meal shows correct items after confirmation and appears in the day's nutrients, and no list contains an allergen or Likely trigger.
9. **M8: Characters and voice.** Mood images, renaming Remi, the character picker, upload your own with moderation, spoken replies. *Done when:* the eval suite passes with every character, so no persona changes safety behavior.
10. **M9: Reminders and widget.** Daily reminder, nudges, streaks, weekly-report push, medication and supplement reminders, Home Screen and Lock Screen widget. *Done when:* nudges stop the moment a day closes, and the widget never shows health data.
11. **M10: Data rights, paywall and polish.** Export, account deletion, app lock, the RevenueCat paywall (switched off), feedback buttons, usage and AI-cost logging, an accessibility pass, a TestFlight build for both testers. *Done when:* both testers can install it and complete a check-in.

**Gate:** the full app installs from TestFlight and every step's test passes.

### Phase 4: iPhone test

- **Who:** you and one friend, on your own iPhones through TestFlight.
- **How long:** 2 to 3 weeks. The ideas were already tested on the desktop, so this phase checks what only the phone does: live Apple Health sync, camera photos, push nudges, the widget, and offline logging.
- **Measured automatically:** check-in time, how often an AI-created entry gets edited, days logged, AI cost per user, crashes, alerts fired.
- **Limits:** two people can't validate the statistics, so the synthetic users remain the test for the insights engine. Teen and ostomy paths aren't exercised.

**Gate (proposed exit criteria)**

- [ ] Both testers logged 5+ days a week.
- [ ] No lost or duplicated entries, including after offline use.
- [ ] Apple Health summaries matched the Health app for both testers.
- [ ] Nudges and the widget behaved as specified.
- [ ] AI cost per active user per month is known.

### Phase 5: Final edits and launch

1. Fix list and tuning from the test: prompts, score weights, confidence thresholds, nudge wording.
2. The launch checklist (see Launch checklist), including professional review of the supplement library and alert rules.
3. Switch on the paywall for the Nutrition tab and character customization.
4. App Store submission.

**Gate:** App Store approval.

### After launch

The website (with multi-device sync), the Android app with Google Health Connect, an IBS mode if you choose to add one, and a fuller ostomy mode.

## Building with Claude Code

Give Claude Code this PRD as `docs/PRD.md`, have it plan one milestone at a time, and keep all shared logic in one package so the app and server can't drift apart.

The Phase 3 playbook, saved as `docs/PLAYBOOK.md`, turns each build step into ready-to-paste prompts, so every Claude Code session starts from the same context.

**Repo layout**

```
remi/
  CLAUDE.md              # product summary, hard rules, commands
  docs/PRD.md            # this document
  docs/PLAYBOOK.md       # the Phase 3 prompt playbook
  apps/mobile/           # Expo app (Expo Router, TypeScript)
  packages/core/         # types, zod schemas, scoring, alert rules, insights statistics, config.ts
  packages/ai/           # prompts, tool schemas, eval suite
  supabase/migrations/   # SQL schema + row-level security policies
  supabase/functions/    # chat-turn, analyze-photo, daily-summary, weekly-report, export-data, delete-account
  scripts/seed/          # synthetic data generator
```

**Recommended stack:** Expo (React Native, TypeScript, Expo Router); expo-sqlite with Drizzle ORM; Zustand; Supabase (Postgres, Auth, Storage, Edge Functions, scheduled jobs); the Anthropic TypeScript SDK; Victory Native for charts; expo-speech-recognition for dictation; expo-notifications; expo-local-authentication for the photo vault and app lock; expo-print and expo-sharing for PDFs; a WidgetKit extension (Swift) for the launch widget; react-native-view-shot for image shares; Sentry. Check current versions when installing.

**Hard rules to put in CLAUDE.md**

- The AI extracts and writes words; code computes scores, statistics and alerts.
- Every write goes to the phone's database first, then syncs.
- Never ship the Claude API key in the app.
- No diagnosis or medication advice in any AI output; run the banned-phrase check on all AI text.
- All thresholds and weights live in `packages/core/config.ts`.
- Every AI output stores its model and prompt version.

**Synthetic test data.** The seeder generates 90 days for four users, with patterns planted so the insights engine can be tested:

| Test user | Planted patterns |
| --- | --- |
| Adult Crohn's, infusion every 8 weeks | Dairy → urgency and looser stools 6–24 h later; symptoms rise in the last 2 weeks of each dosing cycle |
| Adult UC, daily mesalamine | Under 6 h of sleep → more pain the next day; missed doses → blood 24–48 h later |
| Teen UC | Spicy food → urgency within 0–6 h; period days → more bowel movements |
| Control | Random noise only; the engine must find no Likely links |

Seeded users also get Apple Health daily summaries, with a resting heart rate rise planted in the weeks before the Crohn's user's flares, so Body signals charts and rules can be tested without a real device.

**Tests**

- Unit tests (Vitest): scoring golden cases, every alert rule, and the insights engine on the seeded users.
- The AI eval suite (see AI system design).
- A few end-to-end flows (Maestro): onboarding, a full check-in, offline sync.

**Starter prompt for Claude Code**

```
Read docs/PRD.md. Propose the monorepo scaffold, the database schema for M0, and a step-by-step plan for milestone M0 only. Don't write code until I approve the plan.
```

## Launch checklist (Phase 5)

Legal and compliance work happens in Phase 5, after the iPhone test and before public launch. The design already avoids several traps: no diagnosis, no medication advice, AI disclosure and a security baseline. Direct supplement recommendations are the main open risk.

- [ ] A clinical advisor (gastroenterologist and/or IBD dietitian) reviews score formulas, alert rules, "too early to tell" periods, report wording, and the supplement library and timing rules.
- [ ] FDA: confirm the app stays a general wellness and self-tracking tool. The medication-response and disease-trend features are the most sensitive.
- [ ] Privacy law: the FTC Health Breach Notification Rule; state consumer health data laws such as Washington's My Health My Data Act; HIPAA only if you partner with providers.
- [ ] Teens: COPPA (the under-13 block is built in Phase 3) and parental consent or controls for 13–17.
- [ ] Anthropic's Usage Policy lists medical guidance (diagnosing, or recommending starting, stopping or adjusting a treatment or medication) as high-risk. That requires AI disclosure and review by a qualified person, while wellness content is excluded. Remi's direct supplement recommendations may count as recommending a treatment even with the care-team note. Before launch, either have a pharmacist or GI approve the supplement library and its trigger rules, or soften the wording; decide with legal advice.
- [ ] Vendor agreements (Supabase, Anthropic, Sentry), including business associate agreements if HIPAA applies.
- [ ] Terms of service, privacy policy, medical disclaimer, consent screens.
- [ ] App Store review: health-app rules and the privacy label. Sign in with Apple and in-app account deletion are built in Phase 3.
- [ ] Security review and an incident-response plan.
- [ ] Trademark and App Store search for the name Remi; other health apps already use it (see Name).
- [ ] Switch on the RevenueCat paywall for the Nutrition tab and character customization.
- [ ] HealthKit review: Health data isn't used for advertising, the privacy policy covers it, and Remi requests only the types it uses.
- [ ] Developer account: Apple asks that apps providing services in regulated fields such as healthcare be submitted by a legal entity rather than an individual developer ([Apple](https://developer.apple.com/healthkit/)). Consider forming a company (for example an LLC) before submitting.
- [ ] Marketing copy: no "first," "only," "predicts" or "clinically proven" claims (see The problem Remi solves).

## Name

The app and its mascot are both called Remi, a nod to "remission." The first draft's name, Healthi, belongs to an established diet app ([listing](https://apps.apple.com/us/app/-/id404299862)).

Remi isn't unique on the App Store either. [Remi: AI Sleep Coach](https://apps.apple.com/us/app/-/id6760098779) sits in Health & Fitness, and [REMI](https://apps.apple.com/us/app/-/id1206389963) is a children's sleep-clock app by UrbanHello. A listing title such as "Remi: IBD Companion" would set it apart in search, and the trademark check is on the launch checklist.

## Open questions

Draft 4 starts Remi as a desktop app for testing and records your decision to put Settings behind a gear icon. These are what's left.

1. Grocery list: inside the Nutrition tab (assumed), or its own screen?
2. IBS: add an IBS mode after launch, or keep Remi focused on IBD?
3. Quick add (recommended): a "+" button beside the chat for one-tap logging, such as a bowel movement in 5 seconds?
4. Teens: launch at 13+ as planned, or adults first with teens in a later release? Teens carry the most legal work.
5. Supplements at launch: have a pharmacist or GI approve the library, or soften the wording for the public version?
6. Who makes Remi's art: avatar, app icon, mood images and the extra characters?
7. Public beta (recommended): 10–20 people with IBD on TestFlight between the iPhone test and launch?
8. Desktop test: just you, or your friend too? They'd need the Claude desktop app and their own Claude account.
9. Are the Phase 2 and Phase 4 exit criteria the right bar?

## Sources

- [Assessing IBD, GI Society (badgut.org)](https://badgut.org/information-centre/a-z-digestive-topics/assessing-ibd/): HBI and partial Mayo items and bands
- [PUCAI items table (PMC)](https://pmc.ncbi.nlm.nih.gov/articles/PMC5471788/table/T1) and [What is a PUCAI score (WebMD)](https://webmd.com/ibd-crohns-disease/ulcerative-colitis/what-is-pucai-score): PUCAI items and bands
- [Summary of the AGA clinical practice update on diet and nutritional therapies in IBD (gutsandgrowth.com)](https://gutsandgrowth.com/2024/04/01/aga-guidance-nutritional-therapies-for-inflammatory-bowel-disease/): Hashash JG et al., Gastroenterology 2024;166:521–532
- [Anthropic Usage Policy](https://www.anthropic.com/legal/aup): high-risk use case requirements
- [Healthi: Weight Loss, Diet App (App Store)](https://apps.apple.com/us/app/-/id404299862)
- Claude API docs: [Models overview](https://platform.claude.com/docs/en/models/overview), [Tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview), [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs), [Vision](https://platform.claude.com/docs/en/build-with-claude/vision), [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), [Batch processing](https://platform.claude.com/docs/en/build-with-claude/batch-processing)
- [IBD Facts and Stats (CDC)](https://www.cdc.gov/inflammatory-bowel-disease/php/facts-stats/index.html) and [Prevalence of Rome IV IBS in the US (Gastroenterology, 2023)](https://pubmed.ncbi.nlm.nih.gov/37595647/)
- [Wearable devices can detect and predict IBD flare-ups (Mount Sinai, 2025)](https://www.mountsinai.org/about/newsroom/2025/mount-sinai-study-finds-wearable-devices-can-detect-and-predict-inflammatory-bowel-disease-flare-ups)
- [Install an artifact as an app (Claude Help Center)](https://support.claude.com/en/articles/18516354-install-an-artifact-as-an-app)
- [Protecting access to users' health data (Apple Platform Security)](https://support.apple.com/guide/security/protecting-access-to-users-health-data-sec88be9900f/web), [Health and fitness apps (Apple Developer)](https://developer.apple.com/healthkit/) and [react-native-healthkit](https://github.com/kingstinct/react-native-healthkit)
- Similar apps' App Store listings are linked in The problem Remi solves.
