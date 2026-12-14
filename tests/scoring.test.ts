import { describe, expect, it } from 'vitest';
import { fmtMarks, proRatedAllowance, scoreAttempt, scoreQuestion, skipLimitFor, skipPenalty } from '../src/lib/scoring';
import { fakePaper, freshAttempt, saveAt } from './helpers';

const answerAll = (p = fakePaper(), n = 75) => { let a = freshAttempt(p); for (let i = 0; i < n; i++) a = saveAt(a, i, 'A'); return a; };

describe('per-question marks', () => {
  it('+1 correct, −0.25 wrong, 0 blank', () => {
    expect(scoreQuestion('C', 'C')).toEqual({ outcome: 'correct', hundredths: 100 });
    expect(scoreQuestion('C', 'B')).toEqual({ outcome: 'incorrect', hundredths: -25 });
    expect(scoreQuestion('C', null)).toEqual({ outcome: 'unattempted', hundredths: 0 });
  });
});

describe('skip threshold (full mock, N = 12)', () => {
  const p = fakePaper();
  it('all 75 correct scores 75', () => { expect(scoreAttempt(p, answerAll()).summary.score).toBe(75); });
  it('exactly 12 blanks: no skip penalty', () => {
    const s = scoreAttempt(p, answerAll(p, 63)).summary;
    expect(s.unattempted).toBe(12); expect(s.penalisedSkips).toBe(0); expect(s.score).toBe(63);
  });
  it('13 blanks: one blank penalised (−0.10)', () => {
    const s = scoreAttempt(p, answerAll(p, 62)).summary;
    expect(s.penalisedSkips).toBe(1); expect(s.skipPenalty).toBeCloseTo(-0.1, 10); expect(s.score).toBe(61.9);
  });
  it('all blank: (75 − 12) × −0.10 = −6.3', () => {
    const s = scoreAttempt(p, freshAttempt(p)).summary;
    expect(s.score).toBe(-6.3); expect(s.rawScore).toBe(0);
  });
  it('wrong answers and skips combine without floating-point noise', () => {
    let a = answerAll(p, 60); // 60 correct, 15 blank
    a = saveAt(a, 0, 'B'); a = saveAt(a, 1, 'C'); a = saveAt(a, 2, 'D'); // 3 wrong
    const s = scoreAttempt(p, a).summary;
    expect(s.correct).toBe(57); expect(s.incorrect).toBe(3); expect(s.unattempted).toBe(15);
    expect(s.score).toBe(57 - 0.75 - 0.3); // 55.95
    expect(String(s.score)).toBe('55.95');
  });
  it('N = 8 penalises more blanks', () => {
    const s = scoreAttempt(p, { ...answerAll(p, 62), skipLimit: 8 }).summary;
    expect(s.penalisedSkips).toBe(5); expect(s.score).toBe(61.5);
  });
});

describe('palette statuses and evaluation', () => {
  const p = fakePaper();
  it('Marked for Review without an answer is not evaluated; Answered & Marked is', () => {
    let a = answerAll(p, 0);
    a = saveAt(a, 0, null, true);   // marked only
    a = saveAt(a, 1, 'A', true);    // answered & marked
    a = { ...a, states: a.states.map((s, i) => (i === 2 ? { ...s, visited: true, draft: 'A' } : s)) }; // unsaved draft
    const r = scoreAttempt(p, a);
    expect(r.questions[0].outcome).toBe('unattempted');
    expect(r.questions[1].outcome).toBe('correct');
    expect(r.questions[2].outcome).toBe('unattempted');
  });
  it('section scores add up to the raw score', () => {
    let a = answerAll(p, 75); a = saveAt(a, 30, 'B'); a = saveAt(a, 70, null);
    const s = scoreAttempt(p, a).summary;
    const sum = Object.values(s.sections).reduce((x, y) => x + (y?.score ?? 0), 0);
    expect(sum).toBeCloseTo(s.rawScore, 10);
    expect(s.sections.DM?.incorrect).toBe(1); expect(s.sections.VALR?.unattempted).toBe(1);
  });
});

describe('pro-rated skip allowance for sectionals', () => {
  it('round(N × questions / 75)', () => {
    expect(proRatedAllowance(12, 21)).toBe(3); // 3.36
    expect(proRatedAllowance(8, 21)).toBe(2);  // 2.24
    expect(proRatedAllowance(12, 26)).toBe(4); // 4.16
    expect(proRatedAllowance(8, 26)).toBe(3);  // 2.77
    expect(proRatedAllowance(12, 28)).toBe(4); // 4.48
    expect(proRatedAllowance(8, 28)).toBe(3);  // 2.99
    expect(proRatedAllowance(12, 75)).toBe(12);
  });
  it('full mocks use N itself, sectionals the pro-rated value', () => {
    expect(skipLimitFor(fakePaper('full'), 8)).toBe(8);
    expect(skipLimitFor(fakePaper('sectional'), 12)).toBe(3);
  });
  it('a 21-question sectional with 5 blanks loses 0.20 at N = 12', () => {
    const p = fakePaper('sectional');
    let a = freshAttempt(p, 3); for (let i = 0; i < 16; i++) a = saveAt(a, i, 'A');
    const s = scoreAttempt(p, a).summary;
    expect(s.penalisedSkips).toBe(2); expect(s.score).toBe(15.8);
  });
  it('skipPenalty helper', () => { expect(skipPenalty(10, 12)).toEqual({ penalised: 0, penalty: 0 }); expect(skipPenalty(15, 12).penalised).toBe(3); });
});

describe('formatting', () => {
  it('fmtMarks', () => { expect(fmtMarks(12)).toBe('12'); expect(fmtMarks(11.75)).toBe('11.75'); expect(fmtMarks(-0.3)).toBe('−0.3'); expect(fmtMarks(55.95)).toBe('55.95'); expect(fmtMarks(0.1 + 0.2)).toBe('0.3'); });
});
