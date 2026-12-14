import { describe, expect, it } from 'vitest';
import { clearResponse, goTo, markAndNext, saveAndNext, selectDraft, statusCounts, statusOf, switchSection, tickTime, toggleOption } from '../src/lib/examState';
import { fakePaper, freshAttempt } from './helpers';

const p = fakePaper();
const fresh = () => freshAttempt(p);

describe('palette state transitions (all five statuses)', () => {
  it('numbering runs 1–75 in tab order', () => {
    expect(p.questions.map((q) => q.number)).toEqual(Array.from({ length: 75 }, (_, i) => i + 1));
  });
  it('starts with Q1 Not Answered and the rest Not Visited', () => {
    expect(statusCounts(fresh().states)).toEqual({ notVisited: 74, notAnswered: 1, answered: 0, marked: 0, answeredMarked: 0 });
  });
  it('Not Visited → Not Answered when opened without saving', () => {
    const a = goTo(fresh(), 5);
    expect(statusOf(a.states[5])).toBe('notAnswered');
    expect(statusOf(a.states[6])).toBe('notVisited');
  });
  it('Save & Next → Answered, and moves to the next question', () => {
    const a = saveAndNext(selectDraft(fresh(), 'B'));
    expect(statusOf(a.states[0])).toBe('answered'); expect(a.states[0].saved).toBe('B'); expect(a.current).toBe(1);
  });
  it('Mark for Review & Next: with a selection → Answered & Marked; without → Marked', () => {
    let a = markAndNext(selectDraft(fresh(), 'D'));
    expect(statusOf(a.states[0])).toBe('answeredMarked');
    a = markAndNext(a);
    expect(statusOf(a.states[1])).toBe('marked');
  });
  it('Save & Next on a marked question clears the mark', () => {
    let a = markAndNext(selectDraft(fresh(), 'D'));
    a = saveAndNext(goTo(a, 0));
    expect(statusOf(a.states[0])).toBe('answered');
  });
  it('an unsaved selection is discarded when navigating away', () => {
    const a = goTo(selectDraft(fresh(), 'B'), 9);
    expect(a.states[0].saved).toBeNull(); expect(a.states[0].draft).toBeNull(); expect(statusOf(a.states[0])).toBe('notAnswered');
  });
  it('changing a saved answer without saving keeps the old saved answer', () => {
    let a = saveAndNext(selectDraft(fresh(), 'B'));
    a = goTo(selectDraft(goTo(a, 0), 'C'), 3);
    expect(a.states[0].saved).toBe('B');
  });
  it('Clear Response removes the saved answer (→ Not Answered) but keeps a review mark', () => {
    let a = saveAndNext(selectDraft(fresh(), 'B'));
    a = clearResponse(goTo(a, 0));
    expect(statusOf(a.states[0])).toBe('notAnswered');
    let b = markAndNext(selectDraft(fresh(), 'B'));
    b = clearResponse(goTo(b, 0));
    expect(statusOf(b.states[0])).toBe('marked');
  });
  it('clicking the selected option again deselects it', () => {
    let a = toggleOption(fresh(), 'C');
    expect(a.states[0].draft).toBe('C');
    a = toggleOption(a, 'C');
    expect(a.states[0].draft).toBeNull();
    a = saveAndNext(a);
    expect(statusOf(a.states[0])).toBe('notAnswered');
  });
});

describe('sections', () => {
  it('Save & Next on the last question of a section goes to the first question of the next section', () => {
    let a = goTo(fresh(), 25); // last VALR question (Q26)
    a = saveAndNext(selectDraft(a, 'A'));
    expect(a.current).toBe(26); // first DM question (Q27)
    expect(a.sections.find((s) => s.first === a.current)?.id).toBe('DM');
    a = markAndNext(goTo(a, 46)); // last DM (Q47)
    expect(a.current).toBe(47); // first QA (Q48)
    expect(p.questions[a.current].number).toBe(48);
  });
  it('Save & Next on the very last question wraps to the first question of the first section', () => {
    const a = saveAndNext(goTo(fresh(), 74));
    expect(a.current).toBe(0);
  });
  it('a section tab opens its first question, then returns to the last one viewed there', () => {
    let a = switchSection(fresh(), 'QA');
    expect(a.current).toBe(47);
    a = goTo(a, 55);
    a = switchSection(a, 'VALR');
    expect(a.current).toBe(0);
    a = switchSection(a, 'QA');
    expect(a.current).toBe(55);
  });
  it('switching sections discards an unsaved selection', () => {
    const a = switchSection(selectDraft(fresh(), 'B'), 'DM');
    expect(a.states[0].saved).toBeNull();
  });
});

describe('time per question', () => {
  it('adds on-screen time to the current question, capped per tick', () => {
    let a = tickTime(fresh(), 1000, true);
    a = tickTime(a, 61000, true); // long gap (sleep) capped at 5 s
    expect(a.states[0].timeMs).toBe(6000);
    a = tickTime(a, 62000, false);
    expect(a.states[0].timeMs).toBe(6000);
  });
});
