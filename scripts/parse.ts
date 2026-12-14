// Parses the original Markdown question papers and solutions into structured data.
// Pure functions: shared by the importer, the validator and the Vitest content tests.
import { Marked } from 'marked';

export interface RawGroup {
  heading: string;
  firstQ: number | null;
  lastQ: number | null;
  directions: string | null;
  bodyLines: string[];
}
export interface RawQuestion {
  number: number;
  group: RawGroup | null;
  stem: string;
  bodyLines: string[];
  options: { key: string; text: string }[];
  /** Non-option text found after the options started (should never happen). */
  trailing: string[];
}
export interface PaperParse {
  title: string;
  groups: RawGroup[];
  questions: RawQuestion[];
  /** Lines of text that belong to no question or group (should never happen). */
  stray: string[];
}

const Q_RE = /^\*\*(\d+)\.\*\*\s*(.*)$/;
const OPT_RE = /^\(([A-E])\)\s+(.*)$/;
const GROUP_RE = /^###\s+(.+?)\s*$/;
const DIRECTIONS_RE = /^\*[^*].*\*$/;

export function groupRange(heading: string): [number, number] | null {
  const m = heading.match(/\(Questions?\s+(\d+)(?:\s*[–-]\s*(\d+))?\)/) || heading.match(/^Questions?\s+(\d+)(?:\s*[–-]\s*(\d+))?\s+(?:is|are)\s+based/);
  if (!m) return null;
  return [+m[1], m[2] ? +m[2] : +m[1]];
}

const trimEnd = (a: string[]) => { let e = a.length; while (e > 0 && !a[e - 1].trim()) e--; return a.slice(0, e); };
const trimBlank = (a: string[]) => {
  let s = 0, e = a.length;
  while (s < e && !a[s].trim()) s++;
  while (e > s && !a[e - 1].trim()) e--;
  return a.slice(s, e);
};

export function parsePaper(md: string): PaperParse {
  const out: PaperParse = { title: '', groups: [], questions: [], stray: [] };
  // 'pre' = the paper's title block (title, candidate line) before the first heading; not shown in the app.
  let ctx: 'pre' | 'body' | 'instr' = 'pre';
  let group: RawGroup | null = null;
  let q: RawQuestion | null = null;
  // Leading blank lines are kept so a paragraph break after the stem survives; trailing ones are dropped.
  const flushQ = () => { if (q) { q.bodyLines = trimEnd(q.bodyLines); if (!q.bodyLines.some((l) => l.trim())) q.bodyLines = []; out.questions.push(q); q = null; } };
  const closeGroup = () => { if (group) group.bodyLines = trimBlank(group.bodyLines); };

  for (const raw of md.split('\n')) {
    const line = raw.trimEnd();
    if (/^# /.test(line)) { out.title = line.slice(2).trim(); continue; }
    if (/^##\s+Instructions/i.test(line)) { flushQ(); closeGroup(); group = null; ctx = 'instr'; continue; }
    if (/^## /.test(line)) { flushQ(); closeGroup(); group = null; ctx = 'body'; continue; }
    if (line.trim() === '---' || /^\*\*END OF SECTION/.test(line)) { flushQ(); closeGroup(); group = null; ctx = 'body'; continue; }
    const gm = line.match(GROUP_RE);
    if (gm) {
      flushQ(); closeGroup();
      const r = groupRange(gm[1]);
      group = { heading: gm[1], firstQ: r ? r[0] : null, lastQ: r ? r[1] : null, directions: null, bodyLines: [] };
      out.groups.push(group);
      ctx = 'body';
      continue;
    }
    if (ctx === 'instr') continue;
    if (ctx === 'pre' && !Q_RE.test(line)) continue;
    const qm = line.match(Q_RE);
    if (qm) {
      flushQ();
      const n = +qm[1];
      if (group && group.firstQ !== null && (n < group.firstQ || n > (group.lastQ ?? group.firstQ))) { closeGroup(); group = null; }
      q = { number: n, group, stem: qm[2], bodyLines: [], options: [], trailing: [] };
      continue;
    }
    if (q) {
      const om = line.match(OPT_RE);
      if (om) { q.options.push({ key: om[1], text: om[2] }); continue; }
      if (q.options.length) { if (line.trim()) q.trailing.push(line); continue; }
      q.bodyLines.push(line);
      continue;
    }
    if (group) {
      if (group.directions === null && !trimBlank(group.bodyLines).length && DIRECTIONS_RE.test(line.trim())) { group.directions = line.trim(); continue; }
      group.bodyLines.push(line);
      continue;
    }
    if (line.trim()) out.stray.push(line);
  }
  flushQ(); closeGroup();
  return out;
}

// ---------------- Solutions ----------------
export interface KeyRow { number: number; answer: string; type: string; difficulty: string }
export interface Explanation { answer: string; heading: string; markdown: string }
export interface Notes { title: string; markdown: string; numbers: number[] }
export interface SolutionParse {
  keyRows: KeyRow[];
  /** Horizontal "| Q | 1 | 2 … | / | Ans | D | B … |" key, if the file has one. */
  horizontalKey: Map<number, string>;
  explanations: Record<number, Explanation>;
  duplicateExplanations: number[];
  /** Notes attached to groups of questions: "## Passage 1: …" blocks and "**73–75. …**" blocks. */
  notes: Notes[];
  introMarkdown: string;
}

const SOL_Q_RE = /^\*\*Q?(\d+)\.\s+Answer:?\s+([A-E])\b(.*?)\*\*\s*$/;
const SOL_SET_RE = /^\*\*(\d+)\s*[–-]\s*(\d+)\.\s*(.*?)\*\*\s*$/;
const KEY_ROW_RE = /^\|\s*(\d+)\s*\|\s*([A-E])\s*\|\s*([^|]*?)\s*\|\s*([^|]*?)\s*\|\s*$/;

export function parseSolutions(md: string): SolutionParse {
  const res: SolutionParse = { keyRows: [], horizontalKey: new Map(), explanations: {}, duplicateExplanations: [], notes: [], introMarkdown: '' };
  const lines = md.split('\n');

  // Answer-key tables
  let hNums: number[] | null = null;
  for (const line of lines) {
    const k = line.match(KEY_ROW_RE);
    if (k) { res.keyRows.push({ number: +k[1], answer: k[2], type: k[3], difficulty: k[4] }); continue; }
    const cells = line.split('|').slice(1, -1).map((c) => c.trim());
    if (cells[0] === 'Q' && cells.length > 2 && cells.slice(1).every((c) => /^\d+$/.test(c))) { hNums = cells.slice(1).map(Number); continue; }
    if (cells[0] === 'Ans' && hNums) { cells.slice(1).forEach((c, i) => { if (hNums && hNums[i] !== undefined) res.horizontalKey.set(hNums[i], c); }); hNums = null; }
  }

  // Intro: everything before the first "---", minus the title, tables, the "Answer key" heading and the candidate line.
  const intro: string[] = [];
  let i = 0;
  for (; i < lines.length; i++) {
    const l = lines[i];
    if (l.trim() === '---') { i++; break; }
    if (/^##? /.test(l) && i === 0) continue;
    if (/^# /.test(l) || /^##\s+Answer key/i.test(l) || /^\|/.test(l) || /^\*\*Candidate:/.test(l)) continue;
    intro.push(l);
  }
  res.introMarkdown = trimBlank(intro).join('\n').replace(/\n{3,}/g, '\n\n');

  type Cur = { kind: 'q'; n: number; answer: string; heading: string; buf: string[] } | { kind: 'notes'; notes: Notes; buf: string[] } | null;
  let cur: Cur = null;
  let openNotes: Notes | null = null; // "## " notes collect the numbers of the questions that follow
  const close = () => {
    if (!cur) return;
    const text = trimBlank(cur.buf).join('\n');
    if (cur.kind === 'q') {
      if (res.explanations[cur.n]) res.duplicateExplanations.push(cur.n);
      res.explanations[cur.n] = { answer: cur.answer, heading: cur.heading, markdown: text };
    } else cur.notes.markdown = text;
    cur = null;
  };
  for (; i < lines.length; i++) {
    const line = lines[i];
    const qh = line.match(SOL_Q_RE);
    if (qh) {
      close();
      const n = +qh[1];
      if (openNotes) openNotes.numbers.push(n);
      cur = { kind: 'q', n, answer: qh[2], heading: line.replace(/^\*\*|\*\*\s*$/g, ''), buf: [] };
      continue;
    }
    const sh = line.match(SOL_SET_RE);
    if (sh) {
      close();
      const nums: number[] = []; for (let k = +sh[1]; k <= +sh[2]; k++) nums.push(k);
      const notes: Notes = { title: sh[3].replace(/\.$/, ''), markdown: '', numbers: nums };
      res.notes.push(notes);
      cur = { kind: 'notes', notes, buf: [] };
      continue;
    }
    const gh = line.match(/^## (.+)$/);
    if (gh) {
      close();
      openNotes = { title: gh[1].trim(), markdown: '', numbers: [] };
      res.notes.push(openNotes);
      cur = { kind: 'notes', notes: openNotes, buf: [] };
      continue;
    }
    if (line.trim() === '---') { close(); continue; }
    if (cur) cur.buf.push(line);
  }
  close();
  res.notes = res.notes.filter((n) => n.numbers.length);
  return res;
}

// ---------------- Blueprint keys ----------------
/** Reads the "1C 2A 3B …" key recorded under a heading in BLUEPRINT.md. */
export function blueprintKey(md: string, heading: string): Map<number, string> | null {
  const lines = md.split('\n');
  const start = lines.findIndex((l) => l.trim().startsWith(heading));
  if (start < 0) return null;
  for (let i = start + 1; i < lines.length; i++) {
    if (/^#{2,3} /.test(lines[i])) break;
    const toks = [...lines[i].matchAll(/(?:^|\s)(\d+)([A-E])(?=\s|$|\s*\()/g)];
    if (toks.length >= 5) return new Map(toks.map((t) => [+t[1], t[2]]));
  }
  return null;
}

// ---------------- Markdown → HTML ----------------
const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Raw HTML in the source is escaped, never passed through; links are limited to http(s).
const md = new Marked({
  gfm: true,
  breaks: true,
  renderer: {
    html({ text }) { return escapeHtml(text); },
    link({ href, text }) { return /^https?:\/\//.test(href) ? `<a href="${escapeHtml(href)}" rel="noopener noreferrer" target="_blank">${escapeHtml(text)}</a>` : escapeHtml(text); },
    image({ text }) { return escapeHtml(text); },
  },
});

export function md2html(s: string): string { return md.parse(s, { async: false }) as string; }
export function inline(s: string): string { return md.parseInline(s, { async: false }) as string; }
