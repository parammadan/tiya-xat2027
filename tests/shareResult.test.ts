import { describe, expect, it } from 'vitest';
import papers from '../src/data/papers.json';
import { scoreAttempt } from '../src/lib/scoring';
import { mailLink, resultText, whatsappLink, PARAM_EMAIL } from '../src/lib/shareResult';
import type { Paper } from '../src/types';

const full = (papers as unknown as Paper[]).find((p) => p.id === 'full1')!;
const states = full.questions.map((q, i) => ({ saved: i < 40 ? q.answer : i < 50 ? (q.answer === 'A' ? 'B' : 'A') : null, marked: false, visited: true, timeMs: 60000 }));
const attempt = { states, startedAt: 0, submittedAt: 1000, deadline: 0, skipLimit: 12 } as never;

describe('share result', () => {
  const { questions, summary } = scoreAttempt(full, attempt);
  const t = resultText(full, 2, Date.UTC(2026, 11, 20, 9, 0), summary, questions);
  it('summarises score, sections and question lists', () => {
    expect(t).toContain('XAT Full Mock 1 (attempt #2)');
    expect(t).toContain(`Score: ${Math.round(summary.score * 100) / 100} / 75`);
    expect(t).toContain('Correct 40 · Wrong 10 · Unattempted 25');
    expect(t.match(/^- /gm)).toHaveLength(3);
    expect(t).toContain('Wrong: 41, 42, 43');
  });
  it('builds WhatsApp and mail links that round-trip the text', () => {
    expect(decodeURIComponent(whatsappLink(t).split('text=')[1])).toBe(t);
    const m = mailLink('Subj', t);
    expect(m.startsWith(`mailto:${PARAM_EMAIL}?subject=Subj&body=`)).toBe(true);
    expect(m.length).toBeLessThan(2000);
  });
});

import { reportPayload, reportingOn } from '../src/lib/report';
describe('auto report payload', () => {
  it('carries the result text, her answers and a stable id', () => {
    const a = { ...(attempt as object), id: 'att-1', attemptNo: 1, paperId: 'full1' } as never;
    const p = reportPayload(a, full);
    expect(p.id).toBe('att-1');
    expect(p.subject).toMatch(/^Tiya XAT result: XAT Full Mock 1 \(attempt #1\): -?[\d.]+\/75$/);
    expect(p.text).toContain('Her answers (- = left blank): 1');
    expect(p.text).toContain(' 75-');
    expect(typeof reportingOn()).toBe('boolean');
  });
});
