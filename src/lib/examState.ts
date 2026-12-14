// Pure state transitions for the examination interface (XAT / TCS iON palette semantics).
// Questions are stored in tab order, so "next" after the last question of a section is the first question of the next section.
import type { Attempt, QState, QStatus, SectionBound, SectionId } from '../types';

export function emptyStates(n: number): QState[] {
  return Array.from({ length: n }, () => ({ visited: false, saved: null, draft: null, marked: false, timeMs: 0 }));
}

export function statusOf(s: QState): QStatus {
  if (!s.visited) return 'notVisited';
  if (s.marked && s.saved !== null) return 'answeredMarked';
  if (s.marked) return 'marked';
  if (s.saved !== null) return 'answered';
  return 'notAnswered';
}

export const STATUS_LABEL: Record<QStatus, string> = {
  notVisited: 'Not Visited',
  notAnswered: 'Not Answered',
  answered: 'Answered',
  marked: 'Marked for Review',
  answeredMarked: 'Answered & Marked for Review',
};

export const STATUS_ORDER: QStatus[] = ['answered', 'notAnswered', 'notVisited', 'marked', 'answeredMarked'];

export function sectionAt(sections: SectionBound[], idx: number): SectionBound {
  return sections.find((s) => idx >= s.first && idx < s.first + s.count) ?? sections[0];
}

function withState(a: Attempt, i: number, patch: Partial<QState>): Attempt {
  return { ...a, states: a.states.map((s, k) => (k === i ? { ...s, ...patch } : s)) };
}

/** Go to question idx (0-based). Any unsaved selection on the question being left is discarded. */
export function goTo(a: Attempt, idx: number): Attempt {
  const target = Math.min(Math.max(0, idx), a.states.length - 1);
  const leaving = a.current;
  let next = withState(a, leaving, { draft: a.states[leaving].saved });
  next = withState(next, target, { visited: true, draft: next.states[target].saved });
  const sec = sectionAt(a.sections, target);
  return { ...next, current: target, lastInSection: { ...a.lastInSection, [sec.id]: target } };
}

/** Section tab: return to the last question viewed in that section (its first question on the first visit). */
export function switchSection(a: Attempt, id: SectionId): Attempt {
  const sec = a.sections.find((s) => s.id === id);
  if (!sec) return a;
  const last = a.lastInSection[id];
  return goTo(a, last !== undefined && last >= sec.first && last < sec.first + sec.count ? last : sec.first);
}

/** Select an option on screen (null = deselect). The selection is not saved until Save & Next / Mark for Review & Next. */
export function selectDraft(a: Attempt, value: string | null): Attempt {
  return withState(a, a.current, { draft: value, visited: true });
}

/** Clicking the option that is already selected deselects it. */
export function toggleOption(a: Attempt, key: string): Attempt {
  return selectDraft(a, a.states[a.current].draft === key ? null : key);
}

/** Next question in tab order; after the very last question, wraps to the first question of the first section. */
export function nextIndex(a: Attempt): number {
  return a.current + 1 < a.states.length ? a.current + 1 : 0;
}

/** "Save & Next": saves the on-screen response (or nothing), clears the review mark, and moves on. */
export function saveAndNext(a: Attempt): Attempt {
  const i = a.current;
  const saved = withState(a, i, { saved: a.states[i].draft, marked: false, visited: true });
  return goTo(saved, nextIndex(a));
}

/** "Mark for Review & Next": saves the on-screen response (if any), sets the review mark, and moves on. */
export function markAndNext(a: Attempt): Attempt {
  const i = a.current;
  const saved = withState(a, i, { saved: a.states[i].draft, marked: true, visited: true });
  return goTo(saved, nextIndex(a));
}

/** "Clear Response": removes both the on-screen and the saved response. The review mark is kept. */
export function clearResponse(a: Attempt): Attempt {
  return withState(a, a.current, { draft: null, saved: null });
}

/** Add elapsed on-screen time to the current question (capped to ignore sleeps and closed tabs). */
export function tickTime(a: Attempt, now: number, visible: boolean, capMs = 5000): Attempt {
  const delta = Math.max(0, Math.min(now - a.lastTickAt, capMs));
  const i = a.current;
  const states = visible ? a.states.map((s, k) => (k === i ? { ...s, timeMs: s.timeMs + delta } : s)) : a.states;
  return { ...a, states, lastTickAt: now };
}

export function statusCounts(states: QState[]): Record<QStatus, number> {
  const c: Record<QStatus, number> = { notVisited: 0, notAnswered: 0, answered: 0, marked: 0, answeredMarked: 0 };
  states.forEach((s) => { c[statusOf(s)]++; });
  return c;
}

export function sectionStates(a: Pick<Attempt, 'states'>, sec: SectionBound): QState[] {
  return a.states.slice(sec.first, sec.first + sec.count);
}
