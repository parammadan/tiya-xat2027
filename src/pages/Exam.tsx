import { useEffect, useRef, useState } from 'react';
import { navigate, useStore } from '../App';
import { getPaper } from '../data';
import { Avatar, BRAND, CANDIDATE, Html, Legend, StatusTile } from '../components/common';
import { GroupPane, QuestionBody, groupOf, isSplit } from '../components/QuestionView';
import { Calculator } from '../components/Calculator';
import { InstructionsBody } from '../components/Instructions';
import { clearResponse, goTo, markAndNext, saveAndNext, sectionAt, sectionStates, statusCounts, statusOf, switchSection, tickTime, toggleOption, STATUS_LABEL } from '../lib/examState';
import { formatClock, inWarning, isExpired, remainingMs } from '../lib/timer';
import { SECTION_META, type Attempt, type QStatus } from '../types';

const ZOOM_KEY = 'tiya-xat2027.zoom';
const ZOOMS = [0.85, 1, 1.15, 1.3, 1.45, 1.6];

export default function Exam({ attemptId }: { attemptId: string }) {
  const { getAttempt, updateAttempt, submitAttempt } = useStore();
  const attempt = getAttempt(attemptId);
  const paper = attempt ? getPaper(attempt.paperId) : undefined;
  const [now, setNow] = useState(Date.now());
  const [modal, setModal] = useState<null | 'submit' | 'paper' | 'instructions'>(null);
  const [calcOpen, setCalcOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(true);
  const [zoomIdx, setZoomIdx] = useState(() => { const raw = sessionStorage.getItem(ZOOM_KEY); const z = raw === null ? NaN : Number(raw); return Number.isInteger(z) && z >= 0 && z < ZOOMS.length ? z : 1; });
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  // Redirects: unknown attempt → dashboard; submitted → result.
  useEffect(() => {
    if (!attempt) navigate('#/');
    else if (attempt.submittedAt !== null) navigate(`#/result/${attempt.id}`);
  }, [attempt]);

  // Wall-clock driven timer; Part 1 locks and auto-submits at the stored deadline.
  useEffect(() => {
    if (!attempt || attempt.submittedAt !== null) return;
    const id = window.setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (isExpired(t, attempt.deadline)) submitAttempt(attempt.id, true);
    }, 250);
    return () => window.clearInterval(id);
  }, [attempt?.id, attempt?.deadline, attempt?.submittedAt, submitAttempt]);

  // Per-question time accounting, persisted once per second.
  useEffect(() => {
    if (!attempt || attempt.submittedAt !== null) return;
    const id = window.setInterval(() => {
      updateAttempt(attempt.id, (a) => tickTime(a, Date.now(), document.visibilityState === 'visible'));
    }, 1000);
    return () => window.clearInterval(id);
  }, [attempt?.id, attempt?.submittedAt, updateAttempt]);

  useEffect(() => { sessionStorage.setItem(ZOOM_KEY, String(zoomIdx)); }, [zoomIdx]);

  const q = paper && attempt ? paper.questions[attempt.current] : undefined;
  const sec = attempt && q ? sectionAt(attempt.sections, attempt.current) : undefined;
  // Calculator: QA & DI only.
  const calcAllowed = !!sec && SECTION_META[sec.id].calculator;
  useEffect(() => { if (!calcAllowed) setCalcOpen(false); }, [calcAllowed]);
  // Reset scroll: the shared-text pane only when the group changes; the question pane on every question.
  const lastGroup = useRef<string | null | undefined>(undefined);
  useEffect(() => { leftRef.current?.scrollTo(0, 0); }, [q?.groupId]);
  useEffect(() => {
    rightRef.current?.scrollTo(0, 0);
    // Narrow screens scroll the page, not the panes: show the shared text when it changes, otherwise the question itself.
    if (q && window.matchMedia('(max-width: 760px)').matches && lastGroup.current !== undefined) {
      if (q.groupId !== lastGroup.current) window.scrollTo(0, 0);
      else rightRef.current?.scrollIntoView({ block: 'start' });
    }
    lastGroup.current = q?.groupId ?? null;
  }, [q?.idx]);

  if (!attempt || !paper || !q || !sec || attempt.submittedAt !== null) return <div className="page"><p className="container">Loading…</p></div>;

  const remaining = remainingMs(now, attempt.deadline);
  const warn = inWarning(now, attempt.deadline);
  const st = attempt.states[attempt.current];
  const secCounts = statusCounts(sectionStates(attempt, sec));
  const act = (f: (a: Attempt) => Attempt) => updateAttempt(attempt.id, (a) => f(tickTime(a, Date.now(), true)));
  const group = groupOf(paper, q);
  const split = isSplit(paper, q);
  const full = paper.kind === 'full';
  const zoomStyle = { ['--zoom' as string]: ZOOMS[zoomIdx] };
  const scrollQ = (where: 'top' | 'bottom') => {
    const el = rightRef.current; if (!el) return;
    el.scrollTo({ top: where === 'top' ? 0 : el.scrollHeight, behavior: 'smooth' });
  };

  return (
    <div className={`exam${paletteOpen ? '' : ' palette-collapsed'}`}>
      <header className="exam-header">
        <div className="eh-left">
          <div className="eh-brand">{BRAND}</div>
          <div className="eh-sub">{paper.title}</div>
        </div>
        <div className="eh-right">
          {calcAllowed && (
            <button type="button" className="hbtn" onClick={() => setCalcOpen((v) => !v)} aria-pressed={calcOpen} data-testid="calc-btn">
              <CalcIcon /> Calculator
            </button>
          )}
          <button type="button" className="hbtn" onClick={() => setModal('paper')} data-testid="qp-btn"><PaperIcon /> Question Paper</button>
          <button type="button" className="hbtn" onClick={() => setModal('instructions')} data-testid="instr-btn"><InfoIcon /> Instructions</button>
          <div className={`timer${warn ? ' timer-warn' : ''}`} role="timer" aria-live="off" aria-label={`Time left ${formatClock(remaining)}`}>
            <span className="timer-label">Time Left</span>
            <span className="timer-value" data-testid="timer">{formatClock(remaining)}</span>
          </div>
        </div>
      </header>
      {warn && <div className="warn-strip" role="status">Less than five minutes remain. {full ? 'Part 1 locks' : 'The test is submitted'} automatically at 00:00:00.</div>}

      <div className="section-bar">
        <div className="section-tabs" role="tablist" aria-label="Sections">
          {attempt.sections.map((s) => (
            <button key={s.id} type="button" role="tab" aria-selected={s.id === sec.id} className={`section-tab${s.id === sec.id ? ' active' : ''}`}
              title={SECTION_META[s.id].long} data-section={s.id}
              onClick={() => act((a) => switchSection(a, s.id))}>{SECTION_META[s.id].short}</button>
          ))}
        </div>
        <div className="zoom" aria-label="Zoom question text">
          <button type="button" className="icon-btn" onClick={() => setZoomIdx((z) => Math.min(ZOOMS.length - 1, z + 1))} disabled={zoomIdx === ZOOMS.length - 1} aria-label="Zoom in" data-testid="zoom-in"><ZoomIcon plus /></button>
          <button type="button" className="icon-btn" onClick={() => setZoomIdx((z) => Math.max(0, z - 1))} disabled={zoomIdx === 0} aria-label="Zoom out" data-testid="zoom-out"><ZoomIcon /></button>
        </div>
      </div>

      <div className="exam-body">
        <div className="exam-col">
          <div className="q-header">
            <span className="q-no" data-testid="qno">Question No. {q.number}</span>
            <span className="q-sec muted small">{SECTION_META[sec.id].long}</span>
            <button type="button" className="round-btn" onClick={() => scrollQ('bottom')} aria-label="Go to bottom" data-testid="to-bottom">↓</button>
          </div>
          <div className={`exam-main${split ? ' split' : ''}`} style={zoomStyle}>
            {split && group && <div className="pane left" ref={leftRef} tabIndex={0} aria-label="Shared text"><GroupPane group={group} /></div>}
            <div className="pane right" ref={rightRef} aria-label="Question" data-testid="qpane">
              <QuestionBody paper={paper} q={q} value={st.draft} onToggle={(k) => updateAttempt(attempt.id, (a) => toggleOption(a, k))} />
              <div className="to-top-row"><button type="button" className="round-btn" onClick={() => scrollQ('top')} aria-label="Go to top" data-testid="to-top">↑</button></div>
            </div>
          </div>
          <footer className="exam-footer">
            <div className="ef-left">
              <button type="button" className="btn" onClick={() => act(markAndNext)}>Mark for Review &amp; Next</button>
              <button type="button" className="btn" onClick={() => act(clearResponse)}>Clear Response</button>
            </div>
            <div className="ef-right">
              <button type="button" className="btn primary" onClick={() => act(saveAndNext)}>Save &amp; Next</button>
            </div>
          </footer>
        </div>

        <button type="button" className="palette-toggle" onClick={() => setPaletteOpen((v) => !v)} aria-expanded={paletteOpen}
          aria-label={paletteOpen ? 'Collapse question palette' : 'Expand question palette'} data-testid="palette-toggle">{paletteOpen ? '>' : '<'}</button>
        {paletteOpen && (
          <aside className="palette" aria-label="Question palette">
            <div className="palette-candidate"><Avatar /><div><strong>{CANDIDATE}</strong><div className="muted small">Candidate</div></div></div>
            <Legend counts={secCounts} />
            <div className="palette-title">{SECTION_META[sec.id].long}</div>
            <div className="palette-sub muted small">Choose a question</div>
            <div className="palette-grid">
              {Array.from({ length: sec.count }, (_, k) => sec.first + k).map((i) => (
                <StatusTile key={i} status={statusOf(attempt.states[i])} label={paper.questions[i].number} current={attempt.current === i}
                  onClick={() => act((a) => goTo(a, i))} />
              ))}
            </div>
            <button type="button" className="btn submit" onClick={() => setModal('submit')}>Submit</button>
          </aside>
        )}
      </div>

      {calcOpen && calcAllowed && <Calculator onClose={() => setCalcOpen(false)} />}

      {modal === 'submit' && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="submit-title">
          <div className="modal wide">
            <h2 id="submit-title">Exam summary: submit {paper.title}?</h2>
            <table className="data-table compact" data-testid="submit-summary">
              <thead><tr><th>Section</th><th>Questions</th>{(['answered', 'notAnswered', 'marked', 'answeredMarked', 'notVisited'] as QStatus[]).map((k) => <th key={k}>{STATUS_LABEL[k]}</th>)}</tr></thead>
              <tbody>
                {attempt.sections.map((s) => {
                  const c = statusCounts(sectionStates(attempt, s));
                  return <tr key={s.id}><td>{SECTION_META[s.id].short}</td><td>{s.count}</td>{(['answered', 'notAnswered', 'marked', 'answeredMarked', 'notVisited'] as QStatus[]).map((k) => <td key={k}>{c[k]}</td>)}</tr>;
                })}
              </tbody>
            </table>
            <p className="small">Time left: <strong>{formatClock(remaining)}</strong>. After you submit, you cannot change any answer. Unsaved selections and questions only marked for review are not evaluated.</p>
            <div className="actions-row">
              <button type="button" className="btn" onClick={() => setModal(null)}>No, return to the test</button>
              <button type="button" className="btn primary" onClick={() => { setModal(null); submitAttempt(attempt.id, false); }}>Yes, submit</button>
            </div>
          </div>
        </div>
      )}

      {modal === 'paper' && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="qp-title" onClick={(e) => { if (e.target === e.currentTarget) setModal(null); }}>
          <div className="modal sheet" data-testid="qp-modal">
            <div className="sheet-head"><h2 id="qp-title">Question Paper: {SECTION_META[sec.id].long}</h2><button type="button" className="btn" onClick={() => setModal(null)}>Close</button></div>
            <div className="sheet-body">
              {paper.questions.slice(sec.first, sec.first + sec.count).map((x) => {
                const g = groupOf(paper, x);
                const firstOfGroup = g && g.hasBody && paper.questions[x.idx - 1]?.groupId !== g.id;
                return (
                  <div key={x.idx}>
                    {firstOfGroup && <div className="qp-group"><GroupPane group={g} /></div>}
                    <div className="qp-q">
                      <div className="qp-no">Question No. {x.number}</div>
                      {g && !g.hasBody && paper.questions[x.idx - 1]?.groupId !== g.id && <div className="q-label">{g.heading}</div>}
                      <Html className="stem" html={x.stemHtml} />
                      <ol className="qp-opts">{x.options.map((o) => <li key={o.key}><span className="opt-key">({o.key})</span> <Html as="span" html={o.html} /></li>)}</ol>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {modal === 'instructions' && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="in-title" onClick={(e) => { if (e.target === e.currentTarget) setModal(null); }}>
          <div className="modal sheet" data-testid="instr-modal">
            <div className="sheet-head"><h2 id="in-title">Instructions</h2><button type="button" className="btn" onClick={() => setModal(null)}>Close</button></div>
            <div className="sheet-body instructions"><InstructionsBody paper={paper} skipLimit={attempt.skipLimit} skipAllowance={attempt.skipAllowance} /></div>
          </div>
        </div>
      )}
    </div>
  );
}

const CalcIcon = () => (<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="1" width="12" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.4" /><rect x="4" y="3" width="8" height="3" fill="currentColor" /><g fill="currentColor"><circle cx="5" cy="9" r="1" /><circle cx="8" cy="9" r="1" /><circle cx="11" cy="9" r="1" /><circle cx="5" cy="12" r="1" /><circle cx="8" cy="12" r="1" /><circle cx="11" cy="12" r="1" /></g></svg>);
const PaperIcon = () => (<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1h7l3 3v11H3z" fill="none" stroke="currentColor" strokeWidth="1.4" /><path d="M5 7h6M5 10h6M5 13h4" stroke="currentColor" strokeWidth="1.2" /></svg>);
const InfoIcon = () => (<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.4" /><path d="M8 7v5" stroke="currentColor" strokeWidth="1.6" /><circle cx="8" cy="4.6" r="1" fill="currentColor" /></svg>);
const ZoomIcon = ({ plus }: { plus?: boolean }) => (
  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="7.5" cy="7.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M11.5 11.5l5 5" stroke="currentColor" strokeWidth="2" /><path d="M5 7.5h5" stroke="currentColor" strokeWidth="1.6" />{plus && <path d="M7.5 5v5" stroke="currentColor" strokeWidth="1.6" />}</svg>
);
