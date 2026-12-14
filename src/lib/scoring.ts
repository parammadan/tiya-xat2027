// Deterministic XAT scoring. +1 correct, −0.25 wrong, and −0.10 for every unattempted question beyond the skip allowance.
// Arithmetic is done in hundredths of a mark so totals never pick up floating-point noise.
import type { Attempt, Paper, ResultSnapshot, SectionId, SectionResult } from '../types';

export const MARKS = { correct: 1, wrong: -0.25, extraSkip: -0.1 } as const;
const C = 100, W = -25, S = -10; // hundredths

/** Questions in a full XAT Part 1 (QA & DI 28 + DM 21 + VALR 26). */
export const PART1_QUESTIONS = 75;
export const SKIP_ALLOWANCE_OPTIONS = [12, 8] as const;
export const DEFAULT_SKIP_ALLOWANCE = 12;

/** Sectional papers get a pro-rated skip allowance: round(N × section questions / 75). */
export function proRatedAllowance(n: number, questions: number, total = PART1_QUESTIONS): number {
  return Math.round((n * questions) / total);
}

export function skipLimitFor(paper: Pick<Paper, 'kind' | 'questionCount'>, n: number): number {
  return paper.kind === 'full' ? n : proRatedAllowance(n, paper.questionCount);
}

export function skipPenalty(unattempted: number, limit: number): { penalised: number; penalty: number } {
  const penalised = Math.max(0, unattempted - limit);
  return { penalised, penalty: penalised ? (penalised * S) / 100 : 0 };
}

export interface QuestionResult {
  idx: number;
  number: number;
  section: SectionId;
  response: string | null;
  answer: string;
  outcome: 'correct' | 'incorrect' | 'unattempted';
  /** Marks for the answer itself (+1 / −0.25 / 0). The skip penalty is applied to the total, not to individual questions. */
  marks: number;
  marked: boolean;
  timeMs: number;
}

export function scoreQuestion(answer: string, response: string | null): { outcome: QuestionResult['outcome']; hundredths: number } {
  const r = response === null ? null : response.trim().toUpperCase() || null;
  if (r === null) return { outcome: 'unattempted', hundredths: 0 };
  return r === answer.trim().toUpperCase() ? { outcome: 'correct', hundredths: C } : { outcome: 'incorrect', hundredths: W };
}

export function scoreAttempt(paper: Paper, attempt: Pick<Attempt, 'states' | 'startedAt' | 'submittedAt' | 'deadline' | 'skipLimit'>): { questions: QuestionResult[]; summary: ResultSnapshot } {
  let total = 0;
  const questions = paper.questions.map((q, i) => {
    const st = attempt.states[i];
    const response = st ? st.saved : null; // only saved responses are evaluated (Answered, or Answered & Marked for Review)
    const { outcome, hundredths } = scoreQuestion(q.answer, response);
    total += hundredths;
    return { idx: i, number: q.number, section: q.section, response, answer: q.answer, outcome, marks: hundredths / 100, marked: !!st?.marked, timeMs: st?.timeMs ?? 0 };
  });
  const correct = questions.filter((q) => q.outcome === 'correct').length;
  const incorrect = questions.filter((q) => q.outcome === 'incorrect').length;
  const unattempted = questions.length - correct - incorrect;
  const penalised = Math.max(0, unattempted - attempt.skipLimit);
  const sections: Partial<Record<SectionId, SectionResult>> = {};
  for (const s of paper.sections) {
    const qs = questions.slice(s.first, s.first + s.count);
    sections[s.id] = {
      score: qs.reduce((a, q) => a + Math.round(q.marks * 100), 0) / 100,
      correct: qs.filter((q) => q.outcome === 'correct').length,
      incorrect: qs.filter((q) => q.outcome === 'incorrect').length,
      unattempted: qs.filter((q) => q.outcome === 'unattempted').length,
      questions: qs.length,
      timeMs: qs.reduce((a, q) => a + q.timeMs, 0),
    };
  }
  const end = attempt.submittedAt ?? attempt.deadline;
  const summary: ResultSnapshot = {
    score: (total + penalised * S) / 100,
    rawScore: total / 100,
    correct, incorrect, unattempted, attempted: correct + incorrect,
    skipLimit: attempt.skipLimit,
    penalisedSkips: penalised,
    skipPenalty: penalised ? (penalised * S) / 100 : 0,
    accuracy: correct + incorrect ? correct / (correct + incorrect) : 0,
    timeUsedMs: Math.max(0, Math.min(end, attempt.deadline) - attempt.startedAt),
    sections,
  };
  return { questions, summary };
}

/** Formats a mark with up to two decimals: 12, 11.75, −0.3. */
export function fmtMarks(x: number): string {
  const r = Math.round(x * 100) / 100;
  const s = Number.isInteger(r) ? String(r) : r.toFixed(2).replace(/0$/, '');
  return s.replace('-', '−');
}
