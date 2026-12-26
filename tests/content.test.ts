import { describe, expect, it } from 'vitest';
import { validateAll } from '../scripts/validate';
import { buildAll } from '../scripts/import-papers';
import { PAPERS } from '../scripts/papers';

describe('imported content', () => {
  const reports = validateAll();
  it('every paper validates with zero errors (keys match KEYS.md)', () => {
    for (const r of reports) expect(r.errors, r.id).toEqual([]);
    for (const r of reports) expect(r.blueprint).toMatch(/^(\d+)\/\1 keys match$/);
  });
  const papers = buildAll();
  it('papers and section order', () => {
    expect(papers.map((p) => p.id)).toEqual(PAPERS.map((p) => p.id));
    const full = papers.find((p) => p.id === 'full1')!;
    expect(full.questionCount).toBe(75);
    expect(full.sections.map((s) => `${s.id}:${s.count}:${s.firstNumber}`)).toEqual(['VALR:26:1', 'DM:21:27', 'QA:28:48']);
    expect(full.questions.map((q) => q.number)).toEqual(Array.from({ length: 75 }, (_, i) => i + 1));
    expect(full.durationMinutes).toBe(170);
    for (const id of ['dm1', 'dm2', 'dm3']) expect(papers.find((p) => p.id === id)!.questionCount).toBe(21);
    expect(papers.find((p) => p.id === 'qa1')!.questionCount).toBe(28);
    for (const id of ['valr1', 'valr2']) expect(papers.find((p) => p.id === id)!.questionCount).toBe(26);
    expect(papers.find((p) => p.id === 'qa2')!.questionCount).toBe(28);
    expect(papers.find((p) => p.id === 'qa3')!.questionCount).toBe(28);
  });
  it('every question has five options A–E and a key', () => {
    for (const p of papers) for (const q of p.questions) { expect(q.options.map((o) => o.key).join('')).toBe('ABCDE'); expect(q.answer).toMatch(/^[A-E]$/); }
  });
  it('grouped questions point at a group with shared text in the left pane', () => {
    const full = papers.find((p) => p.id === 'full1')!;
    const g = (n: number) => full.groups.find((x) => x.id === full.questions.find((q) => q.number === n)!.groupId);
    expect(g(1)?.hasBody).toBe(true);    // passage
    expect(g(16)?.bodyHtml).toContain('<br>'); // poem keeps its line breaks
    expect(g(66)?.bodyHtml).toContain('<table>');
    expect(g(19)?.hasBody).toBe(false);  // para jumbles: label only, full width
    expect(full.questions.find((q) => q.number === 61)!.groupId).toBeNull(); // standalone after a set
  });
  it('display names carry no design labels', () => {
    expect(papers.map((p) => p.title)).toEqual(['XAT Full Mock 1', 'XAT Full Mock 2', 'Decision Making Sectional 1', 'Decision Making Sectional 2', 'Decision Making Sectional 3', 'QA & DI Sectional 1', 'QA & DI Sectional 2', 'QA & DI Sectional 3', 'VALR Sectional 1', 'VALR Sectional 2', 'VALR Sectional 3', 'Decision Making Sectional 4', 'Decision Making Sectional 5', 'Decision Making Sectional 6', 'VALR Sectional 4', 'VALR Sectional 5', 'VALR Sectional 6', 'Weak-Spot Practice: DM', 'Weak-Spot Practice: VALR']);
  });
});
