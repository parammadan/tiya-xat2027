import { useEffect, useState } from 'react';
import { navigate, useStore } from '../App';
import { getPaper } from '../data';
import { ASPIRATION, MOTTO, SiteFooter, SiteHeader, fmtDate, pct } from '../components/common';
import { fmtMarks, scoreAttempt, skipLimitFor, skipPenalty } from '../lib/scoring';
import { formatDuration } from '../lib/timer';
import { mailLink, resultText, whatsappLink } from '../lib/shareResult';
import { reportingOn } from '../lib/report';
import { SECTION_META } from '../types';

export default function Result({ attemptId }: { attemptId: string }) {
  const { getAttempt } = useStore();
  const attempt = getAttempt(attemptId);
  const paper = attempt ? getPaper(attempt.paperId) : undefined;
  useEffect(() => { if (attempt && attempt.submittedAt === null) navigate(`#/exam/${attempt.id}`); }, [attempt]);
  if (!attempt || !paper) return <div className="page"><SiteHeader /><main className="container"><p>Attempt not found. <a href="#/">Back to dashboard</a></p></main></div>;
  if (attempt.submittedAt === null) return null;

  const { questions, summary: s } = scoreAttempt(paper, attempt);
  const full = paper.kind === 'full';
  const altN = attempt.skipAllowance === 12 ? 8 : 12;
  const altLimit = skipLimitFor(paper, altN);
  const altScore = s.rawScore + skipPenalty(s.unattempted, altLimit).penalty;
  const totalTime = questions.reduce((a, q) => a + q.timeMs, 0);
  const shareText = resultText(paper, attempt.attemptNo, attempt.submittedAt, s, questions);

  return (
    <div className="page">
      <SiteHeader />
      <main className="container">
        <div className="result-note"><span className="hero-aim">{ASPIRATION}</span></div>
        <h1 className="page-title">Result: {paper.title} <span className="muted">(Attempt #{attempt.attemptNo})</span></h1>
        <p className="muted">
          Submitted {fmtDate(attempt.submittedAt)}{attempt.autoSubmitted ? (full ? ' · Part 1 locked automatically when the time ran out' : ' · submitted automatically when the time ran out') : ''}.
          Marking: +1 correct, −0.25 wrong, −0.10 for each unattempted question beyond the first {s.skipLimit}{full ? '' : ' (pro-rated skip allowance)'}.
        </p>
        <section className="score-hero" aria-label="Score summary">
          <div className="score-main"><span className="score-num" data-testid="score">{fmtMarks(s.score)}</span><span className="score-max">/ {paper.questionCount}</span><div className="muted small">Total score</div></div>
          <div className="stat-grid">
            <Stat label="Correct" value={s.correct} cls="ok" hint={`+${fmtMarks(s.correct)}`} />
            <Stat label="Wrong" value={s.incorrect} cls="bad" hint={`${fmtMarks(-0.25 * s.incorrect)}`} />
            <Stat label="Unattempted" value={s.unattempted} hint={`allowance ${s.skipLimit}`} />
            <Stat label="Skip penalty" value={fmtMarks(s.skipPenalty)} hint={`${s.penalisedSkips} × −0.10`} testid="skip-penalty" />
            <Stat label="Accuracy" value={pct(s.accuracy)} hint="correct ÷ attempted" />
            <Stat label="Score before skip penalty" value={fmtMarks(s.rawScore)} />
            <Stat label="Time used" value={formatDuration(s.timeUsedMs)} hint={`of ${paper.durationMinutes} minutes`} />
            <Stat label={`With N = ${altN}`} value={fmtMarks(altScore)} hint={`allowance ${altLimit}${full ? '' : ' (pro-rated)'}`} />
          </div>
        </section>
        <p className="muted small">No percentile or rank is shown. Practice data cannot support one.</p>

        <SendToParam text={shareText} subject={`XAT result: ${paper.title} (attempt #${attempt.attemptNo}) ${fmtMarks(s.score)}/${paper.questionCount}`} />

        <div className="actions-row left">
          <a className="btn primary" href={`#/review/${attempt.id}`}>Review answers and solutions</a>
          <a className="btn" href="#/">Back to dashboard</a>
          <a className="btn" href="#/progress">Performance history</a>
        </div>

        <h2 className="section-title">Section-wise performance</h2>
        <table className="data-table" data-testid="section-table">
          <thead><tr><th>Section</th><th>Questions</th><th>Correct</th><th>Wrong</th><th>Unattempted</th><th>Score (before skip penalty)</th><th>Accuracy</th><th>Time spent</th><th>Avg per question</th></tr></thead>
          <tbody>
            {paper.sections.map((sec) => {
              const r = s.sections[sec.id]!;
              const att = r.correct + r.incorrect;
              return (
                <tr key={sec.id} data-section={sec.id}>
                  <td>{SECTION_META[sec.id].long}</td><td>{r.questions}</td><td>{r.correct}</td><td>{r.incorrect}</td><td>{r.unattempted}</td>
                  <td><strong>{fmtMarks(r.score)}</strong></td><td>{att ? pct(r.correct / att) : '—'}</td>
                  <td>{formatDuration(r.timeMs)}</td><td>{formatDuration(r.timeMs / r.questions)}</td>
                </tr>
              );
            })}
            <tr className="total-row"><td>Total</td><td>{paper.questionCount}</td><td>{s.correct}</td><td>{s.incorrect}</td><td>{s.unattempted}</td><td><strong>{fmtMarks(s.rawScore)}</strong> → {fmtMarks(s.score)} after skip penalty</td><td>{pct(s.accuracy)}</td><td>{formatDuration(totalTime)}</td><td>{formatDuration(totalTime / paper.questionCount)}</td></tr>
          </tbody>
        </table>

        <h2 className="section-title">Question-by-question</h2>
        <table className="data-table" data-testid="qtable">
          <thead><tr><th>Q No.</th><th>Section</th><th>Your answer</th><th>Correct answer</th><th>Outcome</th><th>Marks</th><th>Time on question</th><th></th></tr></thead>
          <tbody>
            {questions.map((r) => (
              <tr key={r.idx} className={`row-${r.outcome}`}>
                <td>{r.number}</td>
                <td>{SECTION_META[r.section].short}</td>
                <td>{r.response ?? <span className="muted">—</span>}</td>
                <td>{r.answer}</td>
                <td className={`outcome ${r.outcome}`}>{r.outcome === 'correct' ? 'Correct' : r.outcome === 'incorrect' ? 'Wrong' : 'Unattempted'}{r.marked ? ' · marked' : ''}</td>
                <td>{r.marks > 0 ? `+${fmtMarks(r.marks)}` : fmtMarks(r.marks)}</td>
                <td>{formatDuration(r.timeMs)}</td>
                <td><a href={`#/review/${attempt.id}/${r.idx}`}>Review</a></td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="muted small">Time on question counts only the time the question was on screen while the test tab was visible. The skip penalty applies to the total, not to particular questions.</p>
        <p className="result-quote">“{MOTTO}”</p>
      </main>
      <SiteFooter />
    </div>
  );
}

function Stat({ label, value, hint, cls, testid }: { label: string; value: string | number; hint?: string; cls?: string; testid?: string }) {
  return (
    <div className={`stat ${cls ?? ''}`} data-testid={testid}>
      <div className="stat-v">{value}</div>
      <div className="stat-l">{label}</div>
      {hint && <div className="stat-h">{hint}</div>}
    </div>
  );
}

function SendToParam({ text, subject }: { text: string; subject: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch { setCopied(false); }
  };
  return (
    <section className="send-result" data-testid="send-result" aria-label="Send this result to Param">
      <div>
        <strong>Send this result to Param</strong>
        <div className="muted small">{reportingOn() ? 'This result is emailed to Param and Bhushan automatically. These buttons are a backup.' : 'Your score is saved only on this device. Send it so Param can follow your progress.'}</div>
      </div>
      <div className="actions-row left">
        <a className="btn primary" href={whatsappLink(text)} target="_blank" rel="noopener noreferrer" data-testid="send-whatsapp">Send on WhatsApp</a>
        <a className="btn" href={mailLink(subject, text)} data-testid="send-email">Send by email</a>
        <button type="button" className="btn" onClick={copy} data-testid="send-copy">{copied ? 'Copied ✓' : 'Copy result'}</button>
      </div>
    </section>
  );
}
