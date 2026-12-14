import { useEffect, useMemo, useRef, useState } from 'react';
import { navigate, useStore } from '../App';
import { getPaper } from '../data';
import { Html, SiteHeader } from '../components/common';
import { GroupPane, QuestionBody, groupOf, isSplit } from '../components/QuestionView';
import { fmtMarks, scoreAttempt, type QuestionResult } from '../lib/scoring';
import { formatDuration } from '../lib/timer';
import { SECTION_META, type SectionId } from '../types';

type Outcome = 'all' | 'correct' | 'incorrect' | 'unattempted' | 'marked';
const OUT_LABEL: Record<Outcome, string> = { all: 'All', correct: 'Correct', incorrect: 'Wrong', unattempted: 'Skipped', marked: 'Marked for review' };

export default function Review({ attemptId, initialIdx }: { attemptId: string; initialIdx?: number }) {
  const { getAttempt } = useStore();
  const attempt = getAttempt(attemptId);
  const paper = attempt ? getPaper(attempt.paperId) : undefined;
  const [sec, setSec] = useState<SectionId | 'all'>('all');
  const [out, setOut] = useState<Outcome>('all');
  const [current, setCurrent] = useState<number>(initialIdx !== undefined && paper && initialIdx >= 0 && initialIdx < paper.questionCount ? initialIdx : 0);
  const rightRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (attempt && attempt.submittedAt === null) navigate(`#/exam/${attempt.id}`); }, [attempt]);
  useEffect(() => { rightRef.current?.scrollTo(0, 0); }, [current]);
  const scored = useMemo(() => (paper && attempt ? scoreAttempt(paper, attempt) : null), [paper, attempt]);
  if (!attempt || !paper || !scored) return <div className="page"><SiteHeader /><main className="container"><p>Attempt not found. <a href="#/">Back to dashboard</a></p></main></div>;
  if (attempt.submittedAt === null) return null;

  const match = (r: QuestionResult, s: SectionId | 'all', o: Outcome) => (s === 'all' || r.section === s) && (o === 'all' || (o === 'marked' ? r.marked : r.outcome === o));
  const list = scored.questions.filter((r) => match(r, sec, out));
  const count = (o: Outcome) => scored.questions.filter((r) => match(r, sec, o)).length;
  const pick = (s: SectionId | 'all', o: Outcome) => {
    setSec(s); setOut(o);
    const first = scored.questions.find((r) => match(r, s, o));
    if (first) setCurrent(first.idx);
  };
  const r = scored.questions[current];
  const q = paper.questions[current];
  const g = groupOf(paper, q);
  const split = isSplit(paper, q);
  const pos = list.findIndex((x) => x.idx === current);
  const secNotes = paper.sections.find((s) => s.id === q.section)?.notesHtml;

  return (
    <div className="review">
      <SiteHeader right={<a href={`#/result/${attempt.id}`}>Result</a>} />
      <div className="review-bar">
        <div><strong>Answer review: {paper.title}</strong> <span className="muted">· Attempt #{attempt.attemptNo} · Score {fmtMarks(scored.summary.score)}/{paper.questionCount} · read-only</span></div>
        <div className="filters">
          {paper.sections.length > 1 && (
            <div className="chip-row" role="group" aria-label="Filter by section">
              {(['all', ...paper.sections.map((s) => s.id)] as (SectionId | 'all')[]).map((s) => (
                <button key={s} className={`chip${sec === s ? ' chip-on' : ''}`} aria-pressed={sec === s} data-filter-section={s} onClick={() => pick(s, out)}>{s === 'all' ? 'All sections' : SECTION_META[s].short}</button>
              ))}
            </div>
          )}
          <div className="chip-row" role="group" aria-label="Filter by outcome">
            {(Object.keys(OUT_LABEL) as Outcome[]).map((o) => (
              <button key={o} className={`chip${out === o ? ' chip-on' : ''}`} aria-pressed={out === o} data-filter-outcome={o} onClick={() => pick(sec, o)}>{OUT_LABEL[o]} ({count(o)})</button>
            ))}
          </div>
        </div>
      </div>
      <div className="review-qnav" aria-label="Questions in this filter">
        {list.length === 0 && <span className="muted small">No questions in this filter.</span>}
        {list.map((x) => (
          <button key={x.idx} className={`qchip q-${x.outcome}${x.idx === current ? ' q-current' : ''}`} onClick={() => setCurrent(x.idx)} aria-label={`Question ${x.number}: ${x.outcome}`}>{x.number}</button>
        ))}
      </div>
      <div className={`review-body${split ? ' split' : ''}`}>
        {split && g && <div className="pane left" tabIndex={0}><GroupPane group={g} /></div>}
        <div className="pane right" ref={rightRef}>
          <div className="q-header plain"><span className="q-no">Question No. {q.number}</span><span className="muted small">{SECTION_META[q.section].long}</span></div>
          <div className={`verdict v-${r.outcome}`} data-testid="verdict">
            {r.outcome === 'correct' ? 'Correct' : r.outcome === 'incorrect' ? 'Wrong' : 'Unattempted'} · {r.marks > 0 ? `+${fmtMarks(r.marks)}` : fmtMarks(r.marks)} marks
            {r.marked && <span className="muted"> · marked for review</span>}
            <span className="muted"> · time on question {formatDuration(r.timeMs)}</span>
          </div>
          <QuestionBody paper={paper} q={q} value={r.response} readOnly review={{ response: r.response }} />
          <div className="review-meta">
            <div><span className="k">Your answer</span><span className="v">{r.response ?? 'Not attempted'}</span></div>
            <div><span className="k">Correct answer</span><span className="v" data-testid="key">{q.answer}</span></div>
            <div><span className="k">Question type</span><span className="v">{q.type || '—'}</span></div>
            <div><span className="k">Setter's difficulty estimate</span><span className="v">{q.difficulty || '—'}</span></div>
          </div>
          <section className="explanation" aria-label="Solution">
            <h3>Solution</h3>
            <p className="muted small">{q.explanationHeading}</p>
            {q.explanationHtml && <Html html={q.explanationHtml} />}
          </section>
          {g && g.notesHtml && (
            <details className="explanation notes" open={!q.explanationHtml || undefined}>
              <summary>{g.notesTitle || 'Notes on this set'}</summary>
              <Html html={g.notesHtml} />
            </details>
          )}
          <div className="actions-row">
            <button className="btn" disabled={pos <= 0} onClick={() => setCurrent(list[pos - 1].idx)}>Previous</button>
            <button className="btn primary" disabled={pos < 0 || pos >= list.length - 1} onClick={() => setCurrent(list[pos + 1].idx)}>Next</button>
          </div>
          {secNotes && (
            <details className="paper-notes">
              <summary>Notes on the {SECTION_META[q.section].long} solutions</summary>
              <Html html={secNotes} />
            </details>
          )}
        </div>
      </div>
    </div>
  );
}
