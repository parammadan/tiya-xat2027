# QA report

Date: 14 Dec 2026. Local build only (not deployed).

## Result

| Gate | Result |
|---|---|
| `npm run build` (keys → import → validate → tsc → vite build) | PASS. 9 papers, 274 questions; every key matches the solutions and `content/KEYS.md`, and `KEYS.md` matches `../BLUEPRINT.md` (see `IMPORT_VALIDATION.md`) |
| `npm test` (Vitest) | 59/59 pass: scoring 14, exam state 15, timer and storage 11, calculator 14, content 5 |
| `npm run e2e` (system Chrome, 1366×768 against `vite preview` at `/tiya-xat2027/`, plus 1280×720 and 390 px phone) | 138/138 pass |

## What the e2e suite covers

- **Dashboard:** every paper in the registry (the e2e paper list, card order, titles and pro-rated allowances are derived from `src/data/papers.json`; full mock first, sectionals grouped QA & DI / DM / VALR), display names, personal note and motto, countdown to 3 Jan 2027 2:00 PM IST, skip-allowance setting (12 default, 8 persists, pro-rated values on cards), attempt history, no horizontal scroll.
- **Instructions page:** 170-minute Part 1 lock, GK note, marking scheme, five-symbol legend, start disabled until "I have read the instructions" is ticked.
- **Exam (full mock):** timer at top right from 02:50:00; tabs VALR / Decision Making / QA & DI (numbered 1–75); Question No. 1 first; 26-tile palette; no calculator in VALR; five radio options; candidate panel with avatar; page fits 1366×768 without scrolling.
- **Palette:** all five statuses (Not Visited, Not Answered, Answered, Marked for Review, Answered & Marked with the green tick), unsaved selection discarded, re-click deselects, Clear Response, legend counts.
- **Calculator:** visible only in QA & DI (hidden and closed in DM and VALR); √144 + 2³ = 20 via the keypad; draggable.
- **Zoom** in/out changes the question font size; **Question Paper** modal lists all 28 questions of the section, read-only; **Instructions** modal.
- **Sections:** tab switching, last-viewed question remembered, passage/caselet/data-set in a left scrollable pane, poem line breaks, standalone questions full width, Save & Next from Q26 (last VALR) → Q27 (DM), Q47 (last DM) → Q48 (QA), Q75 → back to Q1; scroll-to-bottom/top arrows; palette collapse `>` / restore `<`.
- **Refresh mid-exam:** same deadline, answers, statuses and current question.
- **Submit:** per-section confirmation summary; result score −4.25 checked by hand (2 correct, 1 wrong, 72 blank, 60 × −0.10); per-section table with time; 75-row question table; no percentile; personal note shown on the result page and **absent from every exam page**; no internal labels during any exam.
- **Review:** solution and key shown; filters Wrong/Correct/Skipped and by section; set solution shown for Q73 (whose reasoning sits in the shared "73–75" solution); read-only.
- **Sectionals (a loop over every sectional in the registry):** tile count, single tab, calculator only in QA & DI, timer from the registered duration, first question number, every shared text shown in the left pane with its tables/lists/blockquotes, no internal labels or personal note. The first DM sectional is left to expire while away (auto-submitted, all-blank score checked); the last one expires on screen at 00:00:00; the rest are submitted. Extra content checks for dm1 (numbered provisions), qa1 (table + bullets) and valr1 (poem, grammar list). Last-five-minute warning on the full mock.
- **Performance:** graph and attempts table (count = attempts made by the run; dashboard history shows the latest 10), JSON export, import into an emptied store.
- **Other viewports:** 1280×720 exam fits with Save & Next and Submit visible; at 390 px the dashboard and exam have no horizontal scroll, the footer buttons stay on screen and answering works.
- No console errors, no failed requests, assets served from the `/tiya-xat2027/` base path.

## Validator negative test

A tampered copy (Q5 key changed in `DM1_Solutions.md`, one option relabelled (F)) produced six errors: option count, option letters, text after options, key table mismatch, horizontal key mismatch and key-file mismatch. A tampered `BLUEPRINT.md` (DM Sectional 1 Q1 key changed) makes the validator fail with "content/KEYS.md is stale".

## Known limits

- The palette shapes, colours and layout follow XLRI's written instructions; they are not a pixel copy of the TCS iON screen.
- Phone layout is usable, not exam-faithful (the panes stack and the page scrolls).
- Difficulty labels and question types appear only on the post-test review page (they come from the solutions files).
- Answer correctness rests on the blind-solver audits and QA brute-force scripts recorded in `BLUEPRINT.md` (kept outside the repo); the validator checks structure and keys, not reasoning.
