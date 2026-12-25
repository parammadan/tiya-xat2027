// Automatic result reports. When REPORT_URL is set, every submitted attempt that has not been reported yet is sent
// once to a Google Apps Script web app on Param's account, which emails it to Param and Bhushan.
// Reported attempt ids are remembered in this browser so nothing is sent twice; failures are retried on the next visit.
import type { Attempt, Paper } from '../types';
import { scoreAttempt } from './scoring';
import { resultText } from './shareResult';

export const REPORT_URL = '';
// Not a real secret (it ships in the page); it only stops random posts to the web app.
const REPORT_KEY = 'eba061cfae774acb4df2ced0c9804ddc';
const SENT_KEY = 'tiya-xat2027.reported.v1';

export const reportingOn = () => REPORT_URL !== '';

function sentIds(): Set<string> {
  try { return new Set(JSON.parse(localStorage.getItem(SENT_KEY) ?? '[]')); } catch { return new Set(); }
}
function markSent(id: string) {
  const s = sentIds(); s.add(id);
  try { localStorage.setItem(SENT_KEY, JSON.stringify([...s])); } catch { /* storage full: will retry */ }
}

export function reportPayload(a: Attempt, paper: Paper) {
  const { questions, summary } = scoreAttempt(paper, a);
  const responses = questions.map((q) => `${q.number}${q.response ?? '-'}`).join(' ');
  const text = `${resultText(paper, a.attemptNo, a.submittedAt!, summary, questions)}\n\nHer answers (- = left blank): ${responses}`;
  const score = Math.round(summary.score * 100) / 100;
  return { key: REPORT_KEY, id: a.id, subject: `Tiya XAT result: ${paper.title} (attempt #${a.attemptNo}): ${score}/${paper.questionCount}`, text };
}

const inFlight = new Set<string>();
export async function reportPending(attempts: Attempt[], getPaper: (id: string) => Paper | undefined): Promise<number> {
  if (!reportingOn() || typeof fetch === 'undefined') return 0;
  const sent = sentIds();
  let n = 0;
  for (const a of attempts) {
    if (a.submittedAt === null || sent.has(a.id) || inFlight.has(a.id)) continue;
    const paper = getPaper(a.paperId); if (!paper) continue;
    inFlight.add(a.id);
    try {
      // text/plain + no-cors keeps this a "simple" request, which Apps Script accepts without a CORS preflight.
      await fetch(REPORT_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(reportPayload(a, paper)) });
      markSent(a.id); n++;
    } catch { /* offline: retried on the next visit */ } finally { inFlight.delete(a.id); }
  }
  return n;
}
