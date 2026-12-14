# TIYA MADAN | XAT 2027: practice examination centre

A personal XAT-style computer-based-test simulator for Tiya Madan (XAT 2027: Sunday 3 January 2027, 2:00 PM IST). It mirrors the official XAT CBT interface described in XLRI's "Important Instructions": a 170-minute Part 1 shared by QA & DI, Decision Making and VALR, section tabs, the five-status question palette, Save & Next / Mark for Review & Next / Clear Response, Question Paper and Instructions buttons, zoom, and an on-screen scientific calculator in QA & DI only. It is not affiliated with XLRI.

**Status:** local only. Not pushed or deployed (see `DEPLOY.md`).

## Commands

```bash
npm install
npm run dev        # development server at http://localhost:5173/
npm run build      # import → validate → type-check → production build in dist/ (base /tiya-xat2027/)
npm run preview    # serve the build at http://localhost:4173/tiya-xat2027/
npm test           # Vitest unit tests
npm run e2e        # browser checks in system Chrome (needs a build)
```

## Papers

| id | Display name | Questions | Countdown |
|---|---|---|---|
| `full1` | XAT Full Mock 1 | 75 (QA & DI 28, DM 21, VALR 26) | 170 min (Part 1) |
| `qa1` | QA & DI Sectional 1 | 28 | 65 min (suggested) |
| `qa2` | QA & DI Sectional 2 | 28 | 65 min (suggested) |
| `dm1` | Decision Making Sectional 1 | 21 | 50 min (suggested) |
| `dm2` | Decision Making Sectional 2 | 21 | 50 min (suggested) |
| `valr1` | VALR Sectional 1 | 26 | 55 min (suggested) |

**Question numbering in the full mock:** the tabs follow the official order (QA & DI, Decision Making, VALR), but every question keeps the number printed in the source paper (QA 48–75, DM 27–47, VALR 1–26). So the full mock opens on Question No. 48, and the numbers match the PDF paper and the solutions files.

## How to add a new paper

1. **Copy the Markdown** (unchanged) into `content/<id>/`, e.g. `content/valr2/VALR2_QuestionPaper.md` and `VALR2_Solutions.md`. Copy the updated `BLUEPRINT.md` into `content/BLUEPRINT.md` as well (the validator reads the key from there). The files must stay byte-identical to the originals in `~/Desktop/XAT2027/<id>/`; `npm run validate` checks this locally.
2. **Add an entry to the registry** in `scripts/papers.ts`:
   ```ts
   {
     id: 'valr2',
     title: 'VALR Sectional 2',          // candidate-facing; no design labels
     kind: 'sectional',                   // or 'full'
     section: 'VALR',                     // sectionals only: QA | DM | VALR (dashboard grouping, calculator rule)
     durationMinutes: 55,                 // full: 170; sectionals: QA 65, DM 50, VALR 55
     sections: [
       { id: 'VALR', paper: 'VALR2_QuestionPaper.md', solutions: 'VALR2_Solutions.md', expectedCount: 26, firstNumber: 1 },
     ],
     blueprintHeading: '### VALR Sectional 2', // heading in BLUEPRINT.md whose "Key:" line holds "1D 2B …"
   },
   ```
   A full mock lists three sections in tab order (`QA`, `DM`, `VALR`), each with its own paper and solutions file and its first printed question number.
3. **Run** `npm run build && npm test` (and `npm run e2e`). The build fails, with the reason in `reports/IMPORT_VALIDATION.md`, if anything is off. The dashboard picks the paper up automatically; the calculator follows the section (QA & DI only).

### Source formats the parser understands

- Questions: `**N.** stem…`, further lines until the options, then five `(A) …` to `(E) …` lines.
- Groups: `### Passage N (Questions a–b)`, `### Caselet N (Questions a–b)`, `### Set N (Questions a–b)`, `### Poem (Questions a–b)`, `### Questions a–b are based on the following information.`. A group with its own text (passage, caselet, poem, data set with tables or bullets) is shown in a left scrollable pane; a heading without text (`### Para jumbles …`, `### Grammar …`) is shown as a small label above a full-width question. An optional italic first line (`*Read the …*`) is shown as directions.
- Solutions: `**Qn. Answer: X.**`, `**Qn. Answer X.**` or `**n. Answer X (…).**`, followed by the explanation until the next heading. `## Passage N: …` / `## Caselet N: …` notes and `**a–b. Title.**` set solutions are attached to their questions and shown in review. A key table `| Q | Ans | Type | Difficulty |` (and an optional horizontal key) is cross-checked.
- Markdown is rendered with `marked` (GFM tables, bold/italic, lists, line breaks kept so poems keep their lines). Raw HTML in the source is escaped, never rendered.

## Layout

| Path | What it is |
|---|---|
| `content/<id>/` | Byte-identical copies of the source papers and solutions; `content/BLUEPRINT.md` for the final keys |
| `scripts/papers.ts` | Paper registry |
| `scripts/parse.ts` | Markdown parser (papers, solutions, BLUEPRINT keys) and safe Markdown renderer |
| `scripts/import-papers.ts` | Builds `src/data/papers.json` |
| `scripts/validate.ts` | Content validator; writes `reports/IMPORT_VALIDATION.md` and fails on any error |
| `src/lib/` | Pure logic: `scoring.ts`, `examState.ts` (palette semantics, sections), `timer.ts`, `storage.ts`, `calc.ts` (calculator) |
| `src/pages/` | Dashboard, instructions, exam, result, review, performance |
| `tests/` | Vitest suites |
| `e2e/e2e.mjs` | playwright-core + system Chrome at 1366×768, plus 1280×720 and a phone width; screenshots in `e2e/screenshots/` |
| `reports/` | Import validation and QA reports |

## Exam engine rules

| Rule | Behaviour |
|---|---|
| Deadline | `start + duration`, stored with the attempt. Refreshing or reopening never extends it. An attempt that expired while closed is auto-submitted on the next load. No pause. |
| Part 1 lock | At 00:00:00 the full mock locks and every saved answer (including Answered & Marked for Review) is submitted. |
| What is evaluated | Only saved responses (Save & Next, or Mark for Review & Next). Unsaved selections are discarded; Marked for Review without an answer is not evaluated. |
| Marking | +1 correct, −0.25 wrong, −0.10 for each unattempted question beyond the skip allowance N (dashboard setting: 12 default, or 8). Sectionals use round(N × questions / 75). The allowance is fixed into each attempt when it starts. Arithmetic is in hundredths, so totals are exact. |
| Navigation | Save & Next on the last question of a section opens the first question of the next section (the very last question wraps to the first). Section tabs return to the last question viewed in that section. Clicking a selected option again deselects it. |
| Results | Total, per-section scores, correct/wrong/unattempted, skip penalty, accuracy, time per question and per section. No percentile. |
