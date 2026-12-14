import { useEffect, useState } from 'react';
import { useStore, navigate } from '../App';
import { PAPERS } from '../data';
import { ASPIRATION, CANDIDATE, MOTTO, SiteFooter, SiteHeader, fmtDate, paperSubtitle, pct } from '../components/common';
import { fmtMarks, skipLimitFor, SKIP_ALLOWANCE_OPTIONS } from '../lib/scoring';
import { countdownTo, formatClock, remainingMs, XAT_DAY_MS } from '../lib/timer';
import { SECTION_META, type Paper, type SectionId } from '../types';

export default function Dashboard() {
  const { store, storageOk, setSkipAllowance } = useStore();
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = window.setInterval(() => setNow(Date.now()), 30000); return () => window.clearInterval(t); }, []);
  const cd = countdownTo(XAT_DAY_MS, now);
  const fulls = PAPERS.filter((p) => p.kind === 'full');
  const sectionOrder: SectionId[] = ['QA', 'DM', 'VALR'];
  const done = store.attempts.filter((a) => a.result).sort((a, b) => (b.submittedAt ?? 0) - (a.submittedAt ?? 0));
  const n = store.settings.skipAllowance;

  return (
    <div className="page">
      <SiteHeader />
      <main className="container">
        <section className="candidate-hero" aria-label="Candidate">
          <div className="hero-id">
            <span className="k">Candidate</span>
            <div className="hero-name">{CANDIDATE}</div>
            <div className="hero-aim">{ASPIRATION}</div>
            <p className="hero-quote">“{MOTTO}”</p>
          </div>
          <div className="hero-side">
            <div className="countdown" data-testid="countdown" aria-label="Countdown to XAT 2027">
              <div className="k">XAT 2027 · Sunday 3 January 2027, 2:00 PM IST</div>
              {cd.past ? <div className="cd-past">Exam day has arrived. All the best!</div> : (
                <div className="cd-row">
                  <div><span className="cd-v">{cd.days}</span><span className="cd-l">days</span></div>
                  <div><span className="cd-v">{cd.hours}</span><span className="cd-l">hours</span></div>
                  <div><span className="cd-v">{cd.minutes}</span><span className="cd-l">minutes</span></div>
                </div>
              )}
            </div>
            <dl className="hero-facts">
              <div><dt>Papers available</dt><dd>{PAPERS.length} ({fulls.length} full mock{fulls.length === 1 ? '' : 's'}, {PAPERS.length - fulls.length} sectional)</dd></div>
              <div><dt>Attempts completed</dt><dd>{done.length}</dd></div>
            </dl>
          </div>
        </section>
        {!storageOk && <div className="notice warn">This browser is blocking local storage. Progress cannot be saved. Please disable private browsing or allow site data.</div>}

        <section className="settings-card" aria-labelledby="skip-h">
          <h2 id="skip-h">Skip allowance for unattempted questions</h2>
          <p className="small">Each unattempted question beyond the allowance costs −0.10. XLRI's 2027 revision on xatonline.in states <strong>12</strong>; the 2026 instructions said 8. Sectional papers use a pro-rated allowance: round(N × questions / 75). The value is fixed into each attempt when it starts.</p>
          <div className="radio-row" role="radiogroup" aria-label="Skip allowance">
            {SKIP_ALLOWANCE_OPTIONS.map((v) => (
              <label key={v} className={`radio-pill${n === v ? ' on' : ''}`}>
                <input type="radio" name="skip" value={v} checked={n === v} onChange={() => setSkipAllowance(v)} data-testid={`skip-${v}`} />
                N = {v}{v === 12 ? ' (2027, default)' : ' (2026)'}
              </label>
            ))}
          </div>
        </section>

        <h1 className="page-title">Full mocks</h1>
        <div className="mock-grid">{fulls.map((p) => <PaperCard key={p.id} paper={p} />)}</div>

        <h1 className="page-title">Sectional tests</h1>
        {sectionOrder.map((sid) => {
          const ps = PAPERS.filter((p) => p.kind === 'sectional' && p.section === sid);
          if (!ps.length) return null;
          return (
            <section key={sid} className="sec-group" aria-label={SECTION_META[sid].long}>
              <h2 className="section-title">{SECTION_META[sid].long}</h2>
              <div className="mock-grid">{ps.map((p) => <PaperCard key={p.id} paper={p} />)}</div>
            </section>
          );
        })}

        <h2 className="section-title">Attempt history</h2>
        {done.length === 0 ? <p className="muted">No completed attempts yet.</p> : (
          <table className="data-table" data-testid="history">
            <thead><tr><th>Date</th><th>Paper</th><th>Attempt</th><th>Score</th><th>Correct / Wrong / Unattempted</th><th>Accuracy</th><th></th></tr></thead>
            <tbody>
              {done.slice(0, 10).map((a) => {
                const p = PAPERS.find((x) => x.id === a.paperId);
                return (
                  <tr key={a.id}>
                    <td>{fmtDate(a.submittedAt!)}</td><td>{p?.title}</td><td>#{a.attemptNo}{a.autoSubmitted ? ' (auto)' : ''}</td>
                    <td><strong>{fmtMarks(a.result!.score)}</strong> / {p?.questionCount}</td>
                    <td>{a.result!.correct} / {a.result!.incorrect} / {a.result!.unattempted}</td>
                    <td>{pct(a.result!.accuracy)}</td>
                    <td className="links"><a href={`#/result/${a.id}`}>Result</a> · <a href={`#/review/${a.id}`}>Review</a></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
        <p className="muted small">Attempt history is stored only in this browser. It does not sync between devices. Use <a href="#/progress">Performance → Export</a> to keep a backup.</p>
      </main>
      <SiteFooter />
    </div>
  );
}

function PaperCard({ paper }: { paper: Paper }) {
  const { store, activeAttemptFor } = useStore();
  const done = store.attempts.filter((a) => a.paperId === paper.id && a.result);
  const active = activeAttemptFor(paper.id);
  const best = done.length ? Math.max(...done.map((a) => a.result!.score)) : null;
  const limit = skipLimitFor(paper, store.settings.skipAllowance);
  return (
    <article className="mock-card" data-paper={paper.id}>
      <header>
        <h2>{paper.title}</h2>
        <span className="focus">{paperSubtitle(paper)}</span>
      </header>
      <dl className="mock-meta">
        <div><dt>Questions</dt><dd>{paper.questionCount}{paper.kind === 'full' ? ` (${paper.sections.map((s) => `${SECTION_META[s.id].short} ${s.count}`).join(' · ')})` : ''}</dd></div>
        <div><dt>Time</dt><dd>{paper.kind === 'full' ? `${paper.durationMinutes} min (Part 1)` : `${paper.durationMinutes} min suggested`}</dd></div>
        <div><dt>Marking</dt><dd>+1 / −0.25</dd></div>
        <div><dt>{paper.kind === 'full' ? 'Skip allowance' : 'Pro-rated skip allowance'}</dt><dd>{limit}</dd></div>
        <div><dt>Attempts</dt><dd>{done.length}{best !== null ? ` · best ${fmtMarks(best)}/${paper.questionCount}` : ''}</dd></div>
      </dl>
      <div className="mock-actions">
        {active ? (
          <button className="btn primary" onClick={() => navigate(`#/exam/${active.id}`)}>Resume test · {formatClock(remainingMs(Date.now(), active.deadline))} left</button>
        ) : (
          <button className="btn primary" onClick={() => navigate(`#/paper/${paper.id}`)}>{done.length ? 'Reattempt test' : 'Start test'}</button>
        )}
      </div>
    </article>
  );
}
