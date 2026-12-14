# QA report

Date: 13 Dec 2026. Local build only (not deployed).

## Result

| Gate | Result |
|---|---|
| `npm run build` (import → validate → tsc → vite build) | PASS. 6 papers, 199 questions; every key matches the solutions and `BLUEPRINT.md` (see `IMPORT_VALIDATION.md`) |
| `npm test` (Vitest) | 58/58 pass: scoring 14, exam state 14, timer and storage 11, calculator 14, content 5 |
| `npm run e2e` (system Chrome, 1366×768 against `vite preview` at `/tiya-xat2027/`, plus 1280×720 and 390 px phone) | 114/114 pass |

## What the e2e suite covers

- **Dashboard:** six papers (full mock first, sectionals grouped QA & DI / DM / VALR), display names, personal note and motto, countdown to 3 Jan 2027 2:00 PM IST, skip-allowance setting (12 default, 8 persists, pro-rated values on cards), attempt history, no horizontal scroll.
- **Instructions page:** 170-minute Part 1 lock, GK note, marking scheme, five-symbol legend, start disabled until "I have read the instructions" is ticked.
- **Exam (full mock):** timer at top right from 02:50:00; tabs QA & DI / Decision Making / VALR; Question No. 48 first; 28-tile palette; five radio options; candidate panel with avatar; page fits 1366×768 without scrolling.
- **Palette:** all five statuses (Not Visited, Not Answered, Answered, Marked for Review, Answered & Marked with the green tick), unsaved selection discarded, re-click deselects, Clear Response, legend counts.
- **Calculator:** visible only in QA & DI (hidden and closed in DM and VALR); √144 + 2³ = 20 via the keypad; draggable.
- **Zoom** in/out changes the question font size; **Question Paper** modal lists all 28 questions of the section, read-only; **Instructions** modal.
- **Sections:** tab switching, last-viewed question remembered, passage/caselet/data-set in a left scrollable pane, poem line breaks, standalone questions full width, Save & Next from the last QA question → Q27 (DM), last DM → Q1 (VALR), last VALR → back to Q48; scroll-to-bottom/top arrows; palette collapse `>` / restore `<`.
- **Refresh mid-exam:** same deadline, answers, statuses and current question.
- **Submit:** per-section confirmation summary; result score −4.25 checked by hand (2 correct, 1 wrong, 72 blank, 60 × −0.10); per-section table with time; 75-row question table; no percentile; personal note shown on the result page and **absent from every exam page**; no internal labels during any exam.
- **Review:** solution and key shown; filters Wrong/Correct/Skipped and by section; set solution shown for Q73 (whose reasoning sits in the shared "73–75" solution); read-only.
- **Sectionals:** dm1 (pro-rated allowance 3, auto-submit after the deadline passed while away, all-blank score −1.8), qa1 and qa2 (calculator, set tables), valr1 (no calculator, poem, grammar list), dm2 (table caselet; live expiry at 00:00:00 auto-submits); last-five-minute warning.
- **Performance:** graph, attempts table, JSON export, import into an emptied store.
- **Other viewports:** 1280×720 exam fits with Save & Next and Submit visible; at 390 px the dashboard and exam have no horizontal scroll, the footer buttons stay on screen and answering works.
- No console errors, no failed requests, assets served from the `/tiya-xat2027/` base path.

## Validator negative test

A tampered copy (Q5 key changed in `DM1_Solutions.md`, one option relabelled (F)) produced six errors: option count, option letters, text after options, key table mismatch, horizontal key mismatch and BLUEPRINT mismatch.

## Known limits

- The palette shapes, colours and layout follow XLRI's written instructions; they are not a pixel copy of the TCS iON screen.
- Phone layout is usable, not exam-faithful (the panes stack and the page scrolls).
- Difficulty labels and question types appear only on the post-test review page (they come from the solutions files).
- Answer correctness rests on the blind-solver audits and QA brute-force scripts recorded in `BLUEPRINT.md`; the validator checks structure and keys, not reasoning.
