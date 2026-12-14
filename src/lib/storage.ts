// Browser-local persistence for attempts and settings. No backend; data stays on this device.
import type { Attempt, Paper } from '../types';
import { emptyStates } from './examState';
import { makeDeadline, isExpired } from './timer';
import { DEFAULT_SKIP_ALLOWANCE, scoreAttempt, skipLimitFor } from './scoring';

export const STORAGE_KEY = 'tiya-xat2027.v1';

export interface Settings { skipAllowance: number }
export interface Store { version: 1; attempts: Attempt[]; settings: Settings }

export const emptyStore = (): Store => ({ version: 1, attempts: [], settings: { skipAllowance: DEFAULT_SKIP_ALLOWANCE } });

function safeGet(): string | null { try { return localStorage.getItem(STORAGE_KEY); } catch { return null; } }
function safeSet(v: string): boolean { try { localStorage.setItem(STORAGE_KEY, v); return true; } catch { return false; } }

const validAllowance = (n: unknown): n is number => n === 8 || n === 12;

export function parseStore(raw: string | null, papers: Paper[]): Store {
  if (!raw) return emptyStore();
  try {
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.attempts)) {
      const allowance = parsed.settings?.skipAllowance;
      return { version: 1, attempts: parsed.attempts.filter((a: unknown) => isAttempt(a, papers)), settings: { skipAllowance: validAllowance(allowance) ? allowance : DEFAULT_SKIP_ALLOWANCE } };
    }
  } catch { /* fall through */ }
  return emptyStore();
}

export function loadStore(papers: Paper[]): Store { return parseStore(safeGet(), papers); }
export function saveStore(s: Store): boolean { return safeSet(JSON.stringify(s)); }

export function isAttempt(a: unknown, papers: Paper[]): a is Attempt {
  const x = a as Attempt;
  if (!x || typeof x.id !== 'string' || typeof x.paperId !== 'string' || typeof x.startedAt !== 'number' || typeof x.deadline !== 'number') return false;
  const paper = papers.find((p) => p.id === x.paperId);
  return !!paper && Array.isArray(x.states) && x.states.length === paper.questionCount && x.states.every((s) => s && typeof s.visited === 'boolean')
    && typeof x.current === 'number' && Array.isArray(x.sections) && typeof x.skipLimit === 'number';
}

export function newAttempt(paper: Paper, existing: Attempt[], now: number, skipAllowance: number): Attempt {
  const attemptNo = existing.filter((a) => a.paperId === paper.id).length + 1;
  const states = emptyStates(paper.questionCount);
  states[0] = { ...states[0], visited: true };
  return {
    id: `${paper.id}-${now.toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    paperId: paper.id, attemptNo, startedAt: now, deadline: makeDeadline(now, paper.durationMinutes),
    submittedAt: null, autoSubmitted: false, current: 0,
    sections: paper.sections.map((s) => ({ id: s.id, first: s.first, count: s.count })),
    lastInSection: { [paper.sections[0].id]: 0 },
    states, lastTickAt: now, skipAllowance, skipLimit: skipLimitFor(paper, skipAllowance), result: null,
  };
}

/** Finalise an attempt: drop unsaved selections, freeze, and store the result snapshot. Idempotent. */
export function finalise(a: Attempt, paper: Paper, now: number, auto: boolean): Attempt {
  if (a.submittedAt !== null) return a;
  const submittedAt = Math.min(now, a.deadline);
  const frozen: Attempt = { ...a, submittedAt, autoSubmitted: auto, states: a.states.map((s) => ({ ...s, draft: null })) };
  return { ...frozen, result: scoreAttempt(paper, frozen).summary };
}

/** Auto-submit every active attempt whose deadline has passed (e.g. the candidate returns after closing the browser). */
export function finaliseExpired(store: Store, papers: Paper[], now: number): { store: Store; changed: boolean } {
  let changed = false;
  const attempts = store.attempts.map((a) => {
    if (a.submittedAt === null && isExpired(now, a.deadline)) {
      const paper = papers.find((p) => p.id === a.paperId);
      if (paper) { changed = true; return finalise(a, paper, now, true); }
    }
    return a;
  });
  return { store: { ...store, attempts }, changed };
}

export function exportJson(store: Store): string {
  return JSON.stringify({ app: 'tiya-xat2027', version: 1, exportedAt: new Date().toISOString(), settings: store.settings, attempts: store.attempts }, null, 2);
}

/** Merge attempts from a backup. Existing attempts with the same id are kept; invalid entries are rejected. */
export function importJson(store: Store, text: string, papers: Paper[]): { store: Store; added: number; skipped: number; rejected: number } {
  let parsed: unknown;
  try { parsed = JSON.parse(text); } catch { throw new Error('The file is not valid JSON.'); }
  const list = (parsed as { attempts?: unknown })?.attempts;
  if (!Array.isArray(list)) throw new Error('No "attempts" list found in this file.');
  const ids = new Set(store.attempts.map((a) => a.id));
  let added = 0, skipped = 0, rejected = 0;
  const incoming: Attempt[] = [];
  for (const a of list) {
    if (!isAttempt(a, papers)) { rejected++; continue; }
    if (ids.has(a.id)) { skipped++; continue; }
    ids.add(a.id); incoming.push(a); added++;
  }
  return { store: { ...store, attempts: [...store.attempts, ...incoming].sort((x, y) => x.startedAt - y.startedAt) }, added, skipped, rejected };
}
