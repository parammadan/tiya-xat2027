// Plain-text result summary that the candidate can send to Param (WhatsApp, email or clipboard).
// Nothing is sent automatically: the site has no server, so the candidate chooses to share.
import type { QuestionResult } from './scoring';
import type { Paper, ResultSnapshot } from '../types';
import { SECTION_META } from '../types';
import { formatDuration } from './timer';

const fmt = (x: number) => (Math.round(x * 100) / 100).toString();
const pc = (x: number) => `${Math.round(x * 1000) / 10}%`;

// Assembled at run time so the address does not sit in the page as one plain string.
export const PARAM_EMAIL = ['paramm1202', 'gmail.com'].join('@');

export function resultText(paper: Paper, attemptNo: number, submittedAt: number, s: ResultSnapshot, questions: QuestionResult[]): string {
  const date = new Date(submittedAt).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  const lines = [
    `XAT 2027 practice result: ${paper.title} (attempt #${attemptNo})`,
    `Submitted: ${date}`,
    '',
    `Score: ${fmt(s.score)} / ${paper.questionCount}`,
    `Correct ${s.correct} · Wrong ${s.incorrect} · Unattempted ${s.unattempted}`,
    `Skip penalty: ${fmt(s.skipPenalty)} · Accuracy: ${pc(s.accuracy)}`,
    `Time used: ${formatDuration(s.timeUsedMs)} of ${paper.durationMinutes} min`,
  ];
  if (paper.sections.length > 1) {
    lines.push('', 'By section (before skip penalty):');
    for (const sec of paper.sections) {
      const r = s.sections[sec.id]!;
      const att = r.correct + r.incorrect;
      lines.push(`- ${SECTION_META[sec.id].short}: ${fmt(r.score)} / ${r.questions} (C ${r.correct}, W ${r.incorrect}, U ${r.unattempted}; accuracy ${att ? pc(r.correct / att) : '-'}; ${formatDuration(r.timeMs)})`);
    }
  }
  const wrong = questions.filter((q) => q.outcome === 'incorrect').map((q) => q.number);
  const skipped = questions.filter((q) => q.outcome === 'unattempted').map((q) => q.number);
  lines.push('', `Wrong: ${wrong.length ? wrong.join(', ') : 'none'}`, `Unattempted: ${skipped.length ? skipped.join(', ') : 'none'}`);
  return lines.join('\n');
}

export const whatsappLink = (text: string) => `https://wa.me/?text=${encodeURIComponent(text)}`;
export const mailLink = (subject: string, text: string) => `mailto:${PARAM_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
