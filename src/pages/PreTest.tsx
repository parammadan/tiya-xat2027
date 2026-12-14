import { useState } from 'react';
import { navigate, useStore } from '../App';
import { getPaper } from '../data';
import { CANDIDATE, SiteFooter, SiteHeader } from '../components/common';
import { InstructionsBody } from '../components/Instructions';
import { skipLimitFor } from '../lib/scoring';
import { SECTION_META } from '../types';

export default function PreTest({ paperId }: { paperId: string }) {
  const paper = getPaper(paperId);
  const { startAttempt, activeAttemptFor, store } = useStore();
  const [agreed, setAgreed] = useState(false);
  if (!paper) return <div className="page"><SiteHeader /><main className="container"><p>Paper not found. <a href="#/">Back to dashboard</a></p></main></div>;
  const active = activeAttemptFor(paper.id);
  const n = active ? active.skipAllowance : store.settings.skipAllowance;
  const limit = active ? active.skipLimit : skipLimitFor(paper, n);
  const begin = () => { const a = startAttempt(paper.id); if (a) navigate(`#/exam/${a.id}`); };

  return (
    <div className="page">
      <SiteHeader />
      <main className="container narrow instructions">
        <h1 className="page-title">General Instructions</h1>
        <table className="info-table" data-testid="pretest-details">
          <tbody>
            <tr><th>Candidate</th><td>{CANDIDATE}</td></tr>
            <tr><th>Examination</th><td>XAT 2027 Practice</td></tr>
            <tr><th>Paper</th><td>{paper.title}</td></tr>
            <tr><th>{paper.kind === 'full' ? 'Sections (Part 1)' : 'Section'}</th><td>{paper.sections.map((s) => `${SECTION_META[s.id].long} (${s.count})`).join(' · ')}</td></tr>
            <tr><th>Duration</th><td>{paper.kind === 'full' ? `${paper.durationMinutes} minutes (Part 1)` : `${paper.durationMinutes} minutes (suggested time; XAT has no sectional limit)`}</td></tr>
            <tr><th>Number of questions</th><td>{paper.questionCount}, each with five options</td></tr>
            <tr><th>Maximum marks</th><td>{paper.questionCount}</td></tr>
            <tr><th>{paper.kind === 'full' ? 'Skip allowance' : 'Pro-rated skip allowance'}</th><td>{limit}</td></tr>
          </tbody>
        </table>
        <p className="muted small">Please read the instructions carefully before you begin.</p>
        <InstructionsBody paper={paper} skipLimit={limit} skipAllowance={n} />
        <label className="agree">
          <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
          I have read the instructions and agree to attempt this test under examination conditions.
        </label>
        <div className="actions-row">
          <a className="btn" href="#/">Back</a>
          {active ? (
            <button className="btn primary" onClick={() => navigate(`#/exam/${active.id}`)}>Resume Test in Progress</button>
          ) : (
            <button className="btn primary" disabled={!agreed} onClick={begin}>I am ready to begin</button>
          )}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
