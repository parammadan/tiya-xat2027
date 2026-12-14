// Validates the imported papers against the original Markdown sources and the keys in content/KEYS.md (extracted from BLUEPRINT.md).
// Writes reports/IMPORT_VALIDATION.md and exits non-zero if any error is found.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAPERS, type PaperEntry } from './papers.ts';
import { blueprintKey } from './parse.ts';
import { buildPaper, parseSection, CONTENT_ROOT, sectionPaths, type ParsedSection } from './import-papers.ts';
import { BLUEPRINT_SRC } from './extract-keys.ts';

const here = dirname(fileURLToPath(import.meta.url));
/** Where the original papers live (the simulator sits inside ~/Desktop/XAT2027). Absent in CI, in which case the byte check is skipped. */
const ORIGINALS_ROOT = process.env.ORIGINALS_ROOT || join(here, '..', '..');
/** Keys-only file committed with the content. BLUEPRINT.md itself stays outside the repo. */
const KEYS = join(CONTENT_ROOT, 'KEYS.md');

/** Design labels that must never reach the candidate during a test. */
const FORBIDDEN = [/\b20\d\d[- ](?:like|hard|style)\b/i, /\b(?:difficulty|traps?|trap code|question type)\s*:/i, /\bdistractors?\b/i, /\bkey balance\b/i, /\bblind (?:solve|solver|audit)/i, /\baudit trail\b/i, /\|\s*(?:Easy|Moderate|Difficult|Hard)\s*\|/];
const RAW_HTML = /<\s*\/?\s*[a-z!][^>]*>/i;

export interface SectionStats { id: string; questions: number; range: string; groups: number; sharedTexts: number; letters: Record<string, number> }
export interface PaperReport { id: string; title: string; errors: string[]; warnings: string[]; notes: string[]; sections: SectionStats[]; blueprint: string; bytes: string[] }

function checkSection(ps: ParsedSection, errors: string[], warnings: string[]) {
  const s = ps.src; const tag = s.id;
  const qs = ps.paper.questions;
  const nums = qs.map((q) => q.number);
  // 1. Questions: count, numbering, duplicates, markers
  const dup = nums.filter((x, i) => nums.indexOf(x) !== i);
  if (dup.length) errors.push(`${tag}: duplicate question numbers ${[...new Set(dup)].join(', ')}`);
  if (qs.length !== s.expectedCount) errors.push(`${tag}: expected ${s.expectedCount} questions, parsed ${qs.length}`);
  for (let i = 0; i < s.expectedCount; i++) if (!nums.includes(s.firstNumber + i)) errors.push(`${tag}: missing question ${s.firstNumber + i}`);
  nums.forEach((x, i) => { if (x !== s.firstNumber + i) errors.push(`${tag}: question order broken at position ${i + 1} (found Q${x}, expected Q${s.firstNumber + i})`); });
  const markers = (ps.paperMd.match(/^\*\*\d+\.\*\*/gm) || []).length;
  if (markers !== qs.length) errors.push(`${tag}: source has ${markers} question markers but ${qs.length} were parsed`);
  if (ps.paper.stray.length) errors.push(`${tag}: ${ps.paper.stray.length} line(s) belong to no question or group, e.g. "${ps.paper.stray[0].slice(0, 50)}"`);
  // 2. Options
  const optLines = (ps.paperMd.match(/^\([A-E]\) /gm) || []).length;
  const parsedOpts = qs.reduce((a, q) => a + q.options.length, 0);
  if (optLines !== parsedOpts) errors.push(`${tag}: source has ${optLines} option lines but ${parsedOpts} were parsed`);
  for (const q of qs) {
    if (!q.stem.trim()) errors.push(`Q${q.number}: empty stem`);
    const keys = q.options.map((o) => o.key).join('');
    if (q.options.length !== 5) errors.push(`Q${q.number}: has ${q.options.length} options, expected 5`);
    if (keys !== 'ABCDE') errors.push(`Q${q.number}: options are [${keys}], expected ABCDE`);
    q.options.forEach((o) => { if (!o.text.trim()) errors.push(`Q${q.number}(${o.key}): empty option`); });
    if (q.trailing.length) errors.push(`Q${q.number}: text after the options: "${q.trailing[0].slice(0, 50)}"`);
  }
  // 3. Groups
  for (const g of ps.paper.groups) {
    const inG = qs.filter((q) => q.group === g).map((q) => q.number);
    if (g.firstQ !== null) {
      const want: number[] = []; for (let i = g.firstQ; i <= (g.lastQ ?? g.firstQ); i++) want.push(i);
      if (inG.join() !== want.join()) errors.push(`${tag}: group "${g.heading}" names Q${want[0]}–${want[want.length - 1]} but holds [${inG.join(', ')}]`);
    } else warnings.push(`${tag}: group "${g.heading}" has no question range in its heading`);
    if (!inG.length) errors.push(`${tag}: group "${g.heading}" holds no questions`);
    if (/^(Passage|Caselet|Poem|Questions?\s+\d)/i.test(g.heading) && !g.bodyLines.length) errors.push(`${tag}: "${g.heading}" has no shared text`);
  }
  // 4. Keys and explanations
  const keyBy = new Map(ps.sol.keyRows.map((r) => [r.number, r]));
  const seenRows = ps.sol.keyRows.map((r) => r.number);
  const dupRows = seenRows.filter((x, i) => seenRows.indexOf(x) !== i);
  if (dupRows.length) errors.push(`${tag}: duplicate key-table rows ${[...new Set(dupRows)].join(', ')}`);
  if (ps.sol.duplicateExplanations.length) errors.push(`${tag}: duplicate explanations for Q${ps.sol.duplicateExplanations.join(', Q')}`);
  for (const n of Object.keys(ps.sol.explanations).map(Number)) if (!nums.includes(n)) errors.push(`${tag}: solutions explain Q${n}, which is not in the paper`);
  for (const r of ps.sol.keyRows) if (!nums.includes(r.number)) errors.push(`${tag}: key table lists Q${r.number}, which is not in the paper`);
  for (const q of qs) {
    const ex = ps.sol.explanations[q.number];
    const row = keyBy.get(q.number);
    if (!ex) { errors.push(`Q${q.number}: no "Answer" heading in the solutions`); continue; }
    if (!/^[A-E]$/.test(ex.answer)) errors.push(`Q${q.number}: key "${ex.answer}" is not A–E`);
    const setNotes = ps.sol.notes.some((n) => n.numbers.includes(q.number) && n.markdown.trim().length > 80);
    if (ex.markdown.trim().length < 40 && !setNotes) errors.push(`Q${q.number}: missing or very short explanation`);
    if (!row) errors.push(`Q${q.number}: no row in the answer-key table`);
    else {
      if (row.answer !== ex.answer) errors.push(`Q${q.number}: key table says ${row.answer} but the explanation heading says ${ex.answer}`);
      if (!row.type) warnings.push(`Q${q.number}: key table has no question type`);
    }
    const h = ps.sol.horizontalKey.get(q.number);
    if (ps.sol.horizontalKey.size && h !== ex.answer) errors.push(`Q${q.number}: horizontal key says ${h ?? 'nothing'} but the explanation heading says ${ex.answer}`);
  }
  // 5. Verbatim: every fragment shown to the candidate appears in the source file
  const src = ps.paperMd;
  for (const g of ps.paper.groups) for (const l of [g.heading, g.directions ?? '', ...g.bodyLines].filter((x) => x.trim())) if (!src.includes(l)) errors.push(`${tag}: group text not verbatim in source: "${l.slice(0, 40)}…"`);
  for (const q of qs) for (const f of [q.stem, ...q.bodyLines, ...q.options.map((o) => o.text)].filter((x) => x.trim())) if (!src.includes(f)) errors.push(`Q${q.number}: fragment not verbatim in source: "${f.slice(0, 40)}…"`);
  // 6. Candidate-facing text: no design labels, no raw HTML
  const facing: [string, string][] = [];
  for (const g of ps.paper.groups) [g.heading, g.directions ?? '', ...g.bodyLines].forEach((t) => facing.push([`group "${g.heading}"`, t]));
  for (const q of qs) [q.stem, ...q.bodyLines, ...q.options.map((o) => o.text)].forEach((t) => facing.push([`Q${q.number}`, t]));
  for (const [where, t] of facing) {
    for (const re of FORBIDDEN) if (re.test(t)) errors.push(`${where}: candidate-facing text contains a design label (${re}): "${t.slice(0, 60)}"`);
    if (RAW_HTML.test(t)) errors.push(`${where}: raw HTML in candidate-facing text: "${t.slice(0, 60)}"`);
  }
}

export function validatePaper(p: PaperEntry): PaperReport {
  const errors: string[] = []; const warnings: string[] = []; const notes: string[] = []; const bytes: string[] = [];
  const parsed = p.sections.map((s) => parseSection(p, s));
  parsed.forEach((ps) => checkSection(ps, errors, warnings));
  for (const re of FORBIDDEN) if (re.test(p.title)) errors.push(`Paper title "${p.title}" contains a design label`);

  // Paper-level: total count and numbering across sections
  const all = parsed.flatMap((ps) => ps.paper.questions.map((q) => q.number));
  const dupAll = all.filter((x, i) => all.indexOf(x) !== i);
  if (dupAll.length) errors.push(`Question numbers repeat across sections: ${[...new Set(dupAll)].join(', ')}`);
  const expectedTotal = p.sections.reduce((a, s) => a + s.expectedCount, 0);
  if (all.length !== expectedTotal) errors.push(`Paper has ${all.length} questions, expected ${expectedTotal}`);
  if (p.kind === 'full' && expectedTotal !== 75) errors.push(`A full mock must have 75 questions, the registry expects ${expectedTotal}`);
  if (p.kind === 'sectional' && (p.sections.length !== 1 || p.sections[0].id !== p.section)) errors.push('A sectional paper must have exactly one section, matching its "section" field');

  // Cross-check every key against content/KEYS.md, and KEYS.md against BLUEPRINT.md when it is present (locally)
  let blueprint = 'not found';
  const bp = existsSync(KEYS) ? blueprintKey(readFileSync(KEYS, 'utf8'), p.blueprintHeading) : null;
  if (existsSync(BLUEPRINT_SRC)) {
    const src = blueprintKey(readFileSync(BLUEPRINT_SRC, 'utf8'), p.blueprintHeading);
    const fmt = (m: Map<number, string> | null) => (m ? [...m].sort((a, b) => a[0] - b[0]).map(([n, k]) => `${n}${k}`).join(' ') : 'missing');
    if (fmt(src) !== fmt(bp)) errors.push(`content/KEYS.md is stale for "${p.blueprintHeading}" (BLUEPRINT.md differs); run \`npm run keys\``);
  }
  if (!bp) errors.push(`No answer key found under "${p.blueprintHeading}" in content/KEYS.md; run \`npm run keys\``);
  else {
    if (bp.size !== expectedTotal) errors.push(`Key under "${p.blueprintHeading}" has ${bp.size} entries, expected ${expectedTotal}`);
    let match = 0;
    for (const ps of parsed) for (const q of ps.paper.questions) {
      const k = ps.sol.explanations[q.number]?.answer;
      const b = bp.get(q.number);
      if (b === undefined) errors.push(`Q${q.number}: not in the KEYS.md key`);
      else if (k !== b) errors.push(`Q${q.number}: solutions key ${k ?? 'missing'} ≠ KEYS.md key ${b}`);
      else match++;
    }
    blueprint = `${match}/${expectedTotal} keys match`;
  }

  // Byte-identical content copies (only when the originals are present, i.e. locally)
  for (const s of p.sections) {
    const paths = sectionPaths(p, s);
    for (const f of [paths.paper, paths.solutions]) {
      const name = f.split('/').pop()!;
      const orig = join(ORIGINALS_ROOT, p.id, name);
      if (!existsSync(orig)) { bytes.push(`${p.id}/${name}: original not present (check skipped)`); continue; }
      const same = readFileSync(orig).equals(readFileSync(f));
      if (!same) errors.push(`content/${p.id}/${name} differs from the original ${orig}`);
      bytes.push(`${p.id}/${name}: ${same ? 'byte-identical' : 'DIFFERS'}`);
    }
  }

  // Freshness of the generated data
  const jsonPath = join(here, '..', 'src', 'data', 'papers.json');
  if (existsSync(jsonPath)) {
    const stored = (JSON.parse(readFileSync(jsonPath, 'utf8')) as { id: string }[]).find((x) => x.id === p.id);
    if (!stored) errors.push('src/data/papers.json has no entry for this paper; run npm run import');
    else if (JSON.stringify(stored) !== JSON.stringify(JSON.parse(JSON.stringify(buildPaper(p))))) errors.push('src/data/papers.json is stale; run npm run import');
  } else errors.push('src/data/papers.json does not exist; run npm run import');

  for (const ps of parsed) {
    const empty = ps.paper.questions.filter((q) => (ps.sol.explanations[q.number]?.markdown.trim().length ?? 0) < 40).map((q) => q.number);
    if (empty.length) notes.push(`${ps.src.id}: Q${empty.join(', Q')} have no individual explanation; the shared set explanation in the solutions covers them.`);
  }
  const sections = parsed.map((ps) => {
    const letters: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };
    ps.paper.questions.forEach((q) => { const k = ps.sol.explanations[q.number]?.answer; if (k) letters[k] = (letters[k] ?? 0) + 1; });
    const n = ps.paper.questions.map((q) => q.number);
    return { id: ps.src.id, questions: n.length, range: n.length ? `${Math.min(...n)}–${Math.max(...n)}` : '-', groups: ps.paper.groups.length, sharedTexts: ps.paper.groups.filter((g) => g.bodyLines.length).length, letters };
  });
  return { id: p.id, title: p.title, errors, warnings, notes, sections, blueprint, bytes };
}

export function validateAll() { return PAPERS.map(validatePaper); }

function renderReport(reports: PaperReport[]) {
  const errs = reports.reduce((a, r) => a + r.errors.length, 0);
  const totalQ = reports.reduce((a, r) => a + r.sections.reduce((b, s) => b + s.questions, 0), 0);
  const L: string[] = [];
  L.push('# Import validation report', '', `Generated: ${new Date().toISOString()}`, '');
  L.push(`**Result:** ${errs === 0 ? 'PASS' : 'FAIL'}: ${totalQ} questions imported from ${reports.length} papers, ${errs} error(s).`, '');
  L.push('**Sources:** `content/<paper>/*.md` (byte-identical copies of the originals in `~/Desktop/XAT2027/<paper>/`) and `content/KEYS.md` for the final keys (extracted from `BLUEPRINT.md`, which is kept outside the repo). The sources are read-only inputs.', '');
  L.push('## Summary', '', '| Paper | Section | Questions | Numbers | Groups (with shared text) | Key letters A/B/C/D/E |', '|---|---|---|---|---|---|');
  for (const r of reports) for (const s of r.sections) L.push(`| ${r.title} (\`${r.id}\`) | ${s.id} | ${s.questions} | ${s.range} | ${s.groups} (${s.sharedTexts}) | ${['A', 'B', 'C', 'D', 'E'].map((k) => s.letters[k]).join('/')} |`);
  L.push('', '## Answer keys versus KEYS.md', '', '| Paper | Result |', '|---|---|');
  for (const r of reports) L.push(`| ${r.title} | ${r.blueprint} |`);
  L.push('', '## Content copies', '');
  for (const r of reports) r.bytes.forEach((b) => L.push(`- ${b}`));
  L.push('', '## Checks performed', '');
  L.push('- **Questions:** each section holds exactly the expected number of questions, numbered contiguously from its first number, each once and in order. Parsed counts equal the number of `**N.**` markers in the source.');
  L.push('- **Options:** every question has exactly five non-empty options, (A) to (E), in order, with no text after them. Option-line totals equal the source.');
  L.push('- **Groups:** every passage, caselet, poem or data set holds exactly the questions its heading names and has shared text.');
  L.push('- **Keys:** every question has an "Answer X" heading in its solutions file with X in A–E, agreeing with the key table (and the horizontal key where present), and every key equals the final key in `content/KEYS.md`, which in turn must equal `BLUEPRINT.md` when that file is present locally. No duplicate or orphan explanations.');
  L.push('- **Explanations:** every question has an explanation, or is covered by a shared set explanation.');
  L.push('- **Verbatim text:** every heading, direction, shared-text line, stem line and option shown to the candidate appears verbatim in the source file.');
  L.push('- **Candidate-facing text:** no design labels (e.g. "2026-like", "2024-hard", "Difficulty:", "Trap:", "distractor", "audit trail", difficulty table cells) and no raw HTML in anything shown during a test. Paper titles are checked too.');
  L.push('- **Copies:** `content/` files are byte-identical to the originals (checked locally; skipped in CI where the originals are absent).');
  L.push('- **Freshness:** `src/data/papers.json` equals a fresh import.');
  L.push('', '## Errors, warnings and notes', '');
  for (const r of reports) {
    L.push(`### ${r.title}`);
    if (!r.errors.length && !r.warnings.length && !r.notes.length) L.push('No errors or warnings.');
    r.errors.forEach((e) => L.push(`- ERROR: ${e}`));
    r.warnings.forEach((w) => L.push(`- Warning: ${w}`));
    r.notes.forEach((n) => L.push(`- Note: ${n}`));
    L.push('');
  }
  L.push('## Limits of this validation', '');
  L.push('These checks are structural and textual. They confirm that the simulator shows exactly what the source papers contain, scored with the keys recorded in the solutions and in `content/KEYS.md`. They do not re-solve the questions; that was done separately before the keys were finalised.');
  return L.join('\n') + '\n';
}

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const reports = validateAll();
  mkdirSync(join(here, '..', 'reports'), { recursive: true });
  writeFileSync(join(here, '..', 'reports', 'IMPORT_VALIDATION.md'), renderReport(reports));
  const errs = reports.reduce((a, r) => a + r.errors.length, 0);
  for (const r of reports) {
    console.log(`${r.id}: ${r.sections.map((s) => `${s.id} ${s.questions}Q`).join(', ')} | keys ${r.blueprint} | errors ${r.errors.length} warnings ${r.warnings.length}`);
    r.errors.forEach((e) => console.log('  ERROR', e));
    r.warnings.forEach((w) => console.log('  warn ', w));
  }
  console.log(errs ? `FAIL (${errs} errors)` : 'PASS — report written to reports/IMPORT_VALIDATION.md');
  process.exit(errs ? 1 : 0);
}
