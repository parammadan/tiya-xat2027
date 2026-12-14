import type { Attempt, Paper, Question } from '../src/types';
import { emptyStates } from '../src/lib/examState';

/** A synthetic full mock: QA 28, DM 21, VALR 26 (75 questions), every key "A". */
export function fakePaper(kind: 'full' | 'sectional' = 'full'): Paper {
  const layout = kind === 'full' ? ([['QA', 28, 48], ['DM', 21, 27], ['VALR', 26, 1]] as const) : ([['DM', 21, 1]] as const);
  const questions: Question[] = [];
  const sections = layout.map(([id, count, firstNumber]) => {
    const first = questions.length;
    for (let i = 0; i < count; i++) questions.push({ idx: questions.length, number: firstNumber + i, section: id, groupId: null, stemHtml: '', options: [], answer: 'A', type: '', difficulty: '', explanationHeading: '', explanationHtml: '' });
    return { id, first, count, firstNumber, lastNumber: firstNumber + count - 1, notesHtml: '' };
  });
  return { id: kind === 'full' ? 'fakefull' : 'fakesec', title: 'Fake', kind, section: kind === 'full' ? null : 'DM', durationMinutes: kind === 'full' ? 170 : 50, questionCount: questions.length, sections, groups: [], questions };
}

export function freshAttempt(p: Paper, skipLimit = 12): Attempt {
  const states = emptyStates(p.questionCount); states[0] = { ...states[0], visited: true };
  return { id: 'x', paperId: p.id, attemptNo: 1, startedAt: 0, deadline: p.durationMinutes * 60000, submittedAt: null, autoSubmitted: false, current: 0,
    sections: p.sections.map((s) => ({ id: s.id, first: s.first, count: s.count })), lastInSection: {}, states, lastTickAt: 0, skipAllowance: 12, skipLimit, result: null };
}

/** Save `response` for question idx (as if answered and saved). */
export function saveAt(a: Attempt, idx: number, response: string | null, marked = false): Attempt {
  return { ...a, states: a.states.map((s, i) => (i === idx ? { ...s, visited: true, saved: response, marked } : s)) };
}
