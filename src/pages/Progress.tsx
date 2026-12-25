import { useRef, useState } from 'react';
import { useStore } from '../App';
import { PAPERS, getPaper } from '../data';
import { SiteFooter, SiteHeader, fmtDate, pct } from '../components/common';
import { fmtMarks, scoreAttempt } from '../lib/scoring';
import { formatDuration } from '../lib/timer';
import { exportJson, importJson } from '../lib/storage';
import { categoryOf } from '../lib/categories';
import { SECTION_META, type Attempt, type SectionId } from '../types';

export default function Progress() {
  const { store, replaceStore } = useStore();
  const [msg, setMsg] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const done = store.attempts.filter((a) => a.submittedAt !== null && a.result).sort((a, b) => (a.submittedAt ?? 0) - (b.submittedAt ?? 0));

  // Aggregates per section across all completed attempts
  const agg: Record<SectionId, { qs: number; correct: number; wrong: number; skipped: number; marks: number; timeMs: number }> = {
    QA: { qs: 0, correct: 0, wrong: 0, skipped: 0, marks: 0, timeMs: 0 }, DM: { qs: 0, correct: 0, wrong: 0, skipped: 0, marks: 0, timeMs: 0 }, VALR: { qs: 0, correct: 0, wrong: 0, skipped: 0, marks: 0, timeMs: 0 },
  };
  for (const a of done) {
    const paper = getPaper(a.paperId); if (!paper) continue;
    for (const r of scoreAttempt(paper, a).questions) {
      const x = agg[r.section];
      x.qs++; x.marks += r.marks; x.timeMs += r.timeMs;
      if (r.outcome === 'correct') x.correct++; else if (r.outcome === 'incorrect') x.wrong++; else x.skipped++;
    }
  }

  // Aggregates per question type (broad category) across all completed attempts
  const byType = new Map<string, { section: SectionId; cat: string; qs: number; correct: number; wrong: number; skipped: number; marks: number; timeMs: number }>();
  for (const a of done) {
    const paper = getPaper(a.paperId); if (!paper) continue;
    for (const r of scoreAttempt(paper, a).questions) {
      const cat = categoryOf(r.section, paper.questions[r.idx]?.type);
      const key = `${r.section}|${cat}`;
      const x = byType.get(key) ?? { section: r.section, cat, qs: 0, correct: 0, wrong: 0, skipped: 0, marks: 0, timeMs: 0 };
      x.qs++; x.marks += r.marks; x.timeMs += r.timeMs;
      if (r.outcome === 'correct') x.correct++; else if (r.outcome === 'incorrect') x.wrong++; else x.skipped++;
      byType.set(key, x);
    }
  }
  const secOrder: SectionId[] = ['QA', 'DM', 'VALR'];
  const typeRows = [...byType.values()].sort((a, b) => secOrder.indexOf(a.section) - secOrder.indexOf(b.section) || a.marks / a.qs - b.marks / b.qs);

  const doExport = () => {
    const blob = new Blob([exportJson(store)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download = `tiya-xat2027-attempts-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link); link.click(); link.remove(); URL.revokeObjectURL(url);
    setMsg(`Exported ${store.attempts.length} attempt(s).`);
  };
  const doImport = async (f: File) => {
    try {
      const r = importJson(store, await f.text(), PAPERS);
      replaceStore(r.store);
      setMsg(`Imported ${r.added} attempt(s). ${r.skipped} were already present and ${r.rejected} were invalid and ignored.`);
    } catch (e) { setMsg((e as Error).message); }
  };

  return (
    <div className="page">
      <SiteHeader />
      <main className="container">
        <h1 className="page-title">Performance</h1>
        <p className="muted">All data on this page is stored only in this browser on this device. Export a backup and import it on another device if needed.</p>
        <div className="actions-row left">
          <button className="btn" onClick={doExport}>Export attempt history (JSON)</button>
          <button className="btn" onClick={() => fileRef.current?.click()}>Import from backup</button>
          <input ref={fileRef} type="file" accept="application/json,.json" hidden data-testid="import-file" onChange={(e) => { const f = e.target.files?.[0]; if (f) doImport(f); e.target.value = ''; }} />
        </div>
        {msg && <div className="notice" role="status">{msg}</div>}

        {done.length === 0 ? <p>No completed attempts yet. <a href="#/">Start a paper</a>.</p> : (
          <>
            <h2 className="section-title">Score progression</h2>
            <ScoreGraph attempts={done} />

            <h2 className="section-title">Paper summary</h2>
            <table className="data-table">
              <thead><tr><th>Paper</th><th>Attempts</th><th>Best</th><th>Latest</th><th>Latest accuracy</th></tr></thead>
              <tbody>
                {PAPERS.map((p) => {
                  const as = done.filter((a) => a.paperId === p.id);
                  const last = as[as.length - 1];
                  return (
                    <tr key={p.id}>
                      <td>{p.title}</td><td>{as.length}</td>
                      <td>{as.length ? `${fmtMarks(Math.max(...as.map((a) => a.result!.score)))}/${p.questionCount}` : '—'}</td>
                      <td>{last ? `${fmtMarks(last.result!.score)}/${p.questionCount}` : '—'}</td>
                      <td>{last ? pct(last.result!.accuracy) : '—'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <h2 className="section-title">By section (all completed attempts)</h2>
            <table className="data-table">
              <thead><tr><th>Section</th><th>Questions seen</th><th>Correct</th><th>Wrong</th><th>Skipped</th><th>Accuracy</th><th>Marks (before skip penalty)</th><th>Avg time per question</th></tr></thead>
              <tbody>
                {(Object.keys(agg) as SectionId[]).filter((k) => agg[k].qs).map((k) => {
                  const x = agg[k]; const att = x.correct + x.wrong;
                  return <tr key={k}><td>{SECTION_META[k].long}</td><td>{x.qs}</td><td>{x.correct}</td><td>{x.wrong}</td><td>{x.skipped}</td><td>{att ? pct(x.correct / att) : '—'}</td><td>{fmtMarks(x.marks)}</td><td>{formatDuration(x.timeMs / x.qs)}</td></tr>;
                })}
              </tbody>
            </table>

            <h2 className="section-title">By question type (all completed attempts)</h2>
            <p className="muted small">Within each section, the weakest question types come first (lowest net marks per question). Spend your review time at the top of each list.</p>
            <table className="data-table" data-testid="by-type">
              <thead><tr><th>Section</th><th>Question type</th><th>Seen</th><th>Correct</th><th>Wrong</th><th>Skipped</th><th>Accuracy</th><th>Net marks</th><th>Net per question</th><th>Avg time</th></tr></thead>
              <tbody>
                {typeRows.map((x) => {
                  const att = x.correct + x.wrong;
                  return <tr key={x.section + x.cat}><td>{SECTION_META[x.section].short}</td><td>{x.cat}</td><td>{x.qs}</td><td>{x.correct}</td><td>{x.wrong}</td><td>{x.skipped}</td><td>{att ? pct(x.correct / att) : '—'}</td><td>{fmtMarks(x.marks)}</td><td>{fmtMarks(Math.round((100 * x.marks) / x.qs) / 100)}</td><td>{formatDuration(x.timeMs / x.qs)}</td></tr>;
                })}
              </tbody>
            </table>

            <h2 className="section-title">All attempts</h2>
            <table className="data-table" data-testid="all-attempts">
              <thead><tr><th>Date</th><th>Paper</th><th>Attempt</th><th>Score</th><th>C / W / U</th><th>Skip penalty</th><th>Accuracy</th><th>Time used</th><th></th></tr></thead>
              <tbody>
                {[...done].reverse().map((a) => {
                  const p = getPaper(a.paperId);
                  return (
                    <tr key={a.id}>
                      <td>{fmtDate(a.submittedAt!)}</td><td>{p?.title}</td><td>#{a.attemptNo}{a.autoSubmitted ? ' (auto)' : ''}</td>
                      <td><strong>{fmtMarks(a.result!.score)}</strong>/{p?.questionCount}</td>
                      <td>{a.result!.correct} / {a.result!.incorrect} / {a.result!.unattempted}</td>
                      <td>{fmtMarks(a.result!.skipPenalty)} (N {a.result!.skipLimit})</td>
                      <td>{pct(a.result!.accuracy)}</td>
                      <td>{formatDuration(a.result!.timeUsedMs)}</td>
                      <td className="links"><a href={`#/result/${a.id}`}>Result</a> · <a href={`#/review/${a.id}`}>Review</a></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </>
        )}
      </main>
      <SiteFooter />
    </div>
  );
}

/** Score as a percentage of the paper's maximum, so full mocks and sectionals share one scale. */
function ScoreGraph({ attempts }: { attempts: Attempt[] }) {
  const W = 760, H = 240, P = { l: 48, r: 16, t: 14, b: 34 };
  const vals = attempts.map((a) => { const p = getPaper(a.paperId); return p ? (100 * a.result!.score) / p.questionCount : 0; });
  const yMin = Math.min(0, Math.floor(Math.min(...vals) / 10) * 10), yMax = 100;
  const x = (i: number) => P.l + (attempts.length === 1 ? (W - P.l - P.r) / 2 : (i * (W - P.l - P.r)) / (attempts.length - 1));
  const y = (v: number) => P.t + ((yMax - v) * (H - P.t - P.b)) / (yMax - yMin);
  const ticks = [yMin, 0, 25, 50, 75, 100].filter((v, i, arr) => arr.indexOf(v) === i && v >= yMin);
  const short = (id: string) => (getPaper(id)?.title ?? id).replace('XAT Full Mock ', 'FM').replace('Decision Making Sectional ', 'DM').replace('QA & DI Sectional ', 'QA');
  return (
    <figure className="graph">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Scores over ${attempts.length} attempts`}>
        {ticks.map((t) => (<g key={t}><line x1={P.l} x2={W - P.r} y1={y(t)} y2={y(t)} className="grid" /><text x={P.l - 8} y={y(t) + 4} textAnchor="end" className="axis">{t}%</text></g>))}
        <polyline fill="none" className="line" points={attempts.map((_, i) => `${x(i)},${y(vals[i])}`).join(' ')} />
        {attempts.map((a, i) => (
          <g key={a.id}>
            <circle cx={x(i)} cy={y(vals[i])} r={4} className="dot"><title>{`${getPaper(a.paperId)?.title} #${a.attemptNo}: ${fmtMarks(a.result!.score)}`}</title></circle>
            <text x={x(i)} y={H - 12} textAnchor="middle" className="axis">{short(a.paperId)}{a.attemptNo > 1 ? `#${a.attemptNo}` : ''}</text>
          </g>
        ))}
      </svg>
      <figcaption className="muted small">Score as a percentage of each paper's maximum, for each completed attempt in date order.</figcaption>
    </figure>
  );
}
