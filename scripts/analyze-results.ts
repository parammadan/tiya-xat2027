// Analyse Tiya's results: reads exported attempt history (JSON from the Performance page) and/or pasted
// "Send this result to Param" messages (plain text), and prints a Markdown report by paper, section and question type.
// Usage: node scripts/analyze-results.ts <file> [<file> ...]
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { categoryOf, type Sec } from '../src/lib/categories.ts';
import { scoreAttempt } from '../src/lib/scoring.ts';

type Q = { idx: number; number: number; section: Sec; answer: string; type: string };
type P = { id: string; title: string; kind: string; questionCount: number; durationMinutes: number; questions: Q[] };
const here = dirname(fileURLToPath(import.meta.url));
const PAPERS: P[] = JSON.parse(readFileSync(join(here, '../src/data/papers.json'), 'utf8'));

type Row = { paper: P; label: string; outcomes: { q: Q; outcome: 'correct' | 'incorrect' | 'unattempted'; timeMs?: number; response?: string | null }[]; score?: number };
const rows: Row[] = [];

for (const f of process.argv.slice(2)) {
  const raw = readFileSync(f, 'utf8');
  let json: any = null;
  try { json = JSON.parse(raw); } catch { /* plain text */ }
  if (json) {
    const attempts = Array.isArray(json) ? json : json.attempts ?? json.store?.attempts ?? [];
    for (const a of attempts) {
      if (a.submittedAt == null) continue;
      const paper = PAPERS.find((p) => p.id === a.paperId); if (!paper) continue;
      const { questions, summary } = scoreAttempt(paper as any, a);
      rows.push({ paper, label: `${paper.title} #${a.attemptNo} (${new Date(a.submittedAt).toISOString().slice(0, 10)})`, score: summary.score,
        outcomes: questions.map((r) => ({ q: paper.questions[r.idx], outcome: r.outcome, timeMs: r.timeMs, response: r.response })) });
    }
  } else {
    for (const block of raw.split(/(?=XAT 2027 practice result:)/).filter((b) => b.startsWith('XAT 2027 practice result:'))) {
      const m = block.match(/practice result: (.+?) \(attempt #(\d+)\)/); if (!m) continue;
      const paper = PAPERS.find((p) => p.title === m[1].trim()); if (!paper) { console.error(`Unknown paper: ${m[1]}`); continue; }
      const list = (label: string) => { const x = block.match(new RegExp(`^${label}: (.*)$`, 'm'))?.[1] ?? ''; return new Set(x === 'none' ? [] : x.split(/,\s*/).map(Number).filter(Boolean)); };
      const wrong = list('Wrong'), skipped = list('Unattempted');
      const score = Number(block.match(/^Score: (-?[\d.]+)/m)?.[1]);
      rows.push({ paper, label: `${paper.title} #${m[2]}`, score, outcomes: paper.questions.map((q) => ({ q, outcome: wrong.has(q.number) ? 'incorrect' : skipped.has(q.number) ? 'unattempted' : 'correct' })) });
    }
  }
}
if (!rows.length) { console.log('No results found. Pass exported JSON and/or a text file with the pasted result messages.'); process.exit(1); }

const f2 = (x: number) => (Math.round(x * 100) / 100).toString();
const pc = (a: number, b: number) => (b ? `${Math.round((100 * a) / b)}%` : '—');
const marks = (o: string) => (o === 'correct' ? 1 : o === 'incorrect' ? -0.25 : 0);
const out: string[] = ['# Tiya: XAT practice results analysis', '', `Attempts analysed: ${rows.length}`, '', '## Attempts', '', '| Attempt | Score | Correct | Wrong | Skipped | Accuracy |', '|---|---|---|---|---|---|'];
for (const r of rows) {
  const c = r.outcomes.filter((o) => o.outcome === 'correct').length, w = r.outcomes.filter((o) => o.outcome === 'incorrect').length;
  out.push(`| ${r.label} | ${r.score != null && !Number.isNaN(r.score) ? f2(r.score) : '—'} / ${r.paper.questionCount} | ${c} | ${w} | ${r.outcomes.length - c - w} | ${pc(c, c + w)} |`);
}
type Agg = { n: number; c: number; w: number; s: number; m: number; t: number; tn: number; wrongQs: string[] };
const agg = new Map<string, Agg>();
const bump = (k: string, o: Row['outcomes'][number], r: Row) => {
  const a = agg.get(k) ?? { n: 0, c: 0, w: 0, s: 0, m: 0, t: 0, tn: 0, wrongQs: [] };
  a.n++; a.m += marks(o.outcome); if (o.timeMs != null) { a.t += o.timeMs; a.tn++; }
  if (o.outcome === 'correct') a.c++; else if (o.outcome === 'incorrect') { a.w++; a.wrongQs.push(`${r.paper.id} Q${o.q.number}`); } else a.s++;
  agg.set(k, a);
};
for (const r of rows) for (const o of r.outcomes) { bump(`S|${o.q.section}`, o, r); bump(`T|${o.q.section}|${categoryOf(o.q.section, o.q.type)}`, o, r); }
const line = (name: string, a: Agg) => `| ${name} | ${a.n} | ${a.c} | ${a.w} | ${a.s} | ${pc(a.c, a.c + a.w)} | ${f2(a.m)} | ${f2(a.m / a.n)} | ${a.tn ? Math.round(a.t / a.tn / 1000) + ' s' : '—'} |`;
const head = (first: string) => [`| ${first} | Seen | Correct | Wrong | Skipped | Accuracy | Net marks | Net per Q | Avg time |`, '|---|---|---|---|---|---|---|---|---|'];
out.push('', '## By section', '', ...head('Section'));
for (const s of ['QA', 'DM', 'VALR']) { const a = agg.get(`S|${s}`); if (a) out.push(line(s, a)); }
out.push('', '## By question type (weakest first within each section)', '', ...head('Section / type'));
const types = [...agg].filter(([k]) => k.startsWith('T|')).map(([k, a]) => ({ sec: k.split('|')[1], cat: k.split('|')[2], a }));
for (const s of ['QA', 'DM', 'VALR']) for (const t of types.filter((x) => x.sec === s).sort((x, y) => x.a.m / x.a.n - y.a.m / y.a.n)) out.push(line(`${s}: ${t.cat}`, t.a));
const weak = types.filter((t) => t.a.n >= 3).sort((x, y) => x.a.m / x.a.n - y.a.m / y.a.n).slice(0, 5);
out.push('', '## Weakest five question types (at least 3 questions seen)', '');
for (const t of weak) out.push(`- **${t.sec}: ${t.cat}**: net ${f2(t.a.m / t.a.n)} per question, accuracy ${pc(t.a.c, t.a.c + t.a.w)}, skipped ${t.a.s}/${t.a.n}. Wrong: ${t.a.wrongQs.join(', ') || 'none'}`);
console.log(out.join('\n'));
