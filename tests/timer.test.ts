import { describe, expect, it } from 'vitest';
import { countdownTo, formatClock, formatDuration, inWarning, isExpired, makeDeadline, remainingMs, XAT_DAY_MS } from '../src/lib/timer';
import { exportJson, finalise, finaliseExpired, importJson, newAttempt, parseStore, emptyStore } from '../src/lib/storage';
import { saveAndNext, selectDraft } from '../src/lib/examState';
import { fakePaper } from './helpers';

const full = fakePaper('full');
const sec = fakePaper('sectional');
const papers = [full, sec];

describe('wall-clock timer', () => {
  it('Part 1 deadline is start + 170 minutes; sectional uses its suggested time', () => {
    expect(makeDeadline(1000, 170)).toBe(1000 + 170 * 60000);
    expect(newAttempt(full, [], 0, 12).deadline).toBe(170 * 60000);
    expect(newAttempt(sec, [], 0, 12).deadline).toBe(50 * 60000);
  });
  it('clock format is hh:mm:ss, rounded up', () => {
    expect(formatClock(170 * 60000)).toBe('02:50:00');
    expect(formatClock(170 * 60000 - 1)).toBe('02:50:00');
    expect(formatClock(59_001)).toBe('00:01:00');
    expect(formatClock(0)).toBe('00:00:00');
  });
  it('expiry, remaining and warning', () => {
    expect(isExpired(999, 1000)).toBe(false); expect(isExpired(1000, 1000)).toBe(true);
    expect(remainingMs(2000, 1000)).toBe(0);
    expect(inWarning(0, 4 * 60000)).toBe(true); expect(inWarning(0, 6 * 60000)).toBe(false);
  });
  it('formatDuration', () => { expect(formatDuration(65000)).toBe('1 min 05 s'); expect(formatDuration(3_720_000)).toBe('1 h 02 min'); expect(formatDuration(4000)).toBe('4 s'); });
  it('countdown to XAT day (3 Jan 2027, 2:00 PM IST = 08:30 UTC)', () => {
    expect(new Date(XAT_DAY_MS).toISOString()).toBe('2027-01-03T08:30:00.000Z');
    const c = countdownTo(XAT_DAY_MS, XAT_DAY_MS - (2 * 1440 + 3 * 60 + 4) * 60000);
    expect(c).toEqual({ days: 2, hours: 3, minutes: 4, past: false });
    expect(countdownTo(XAT_DAY_MS, XAT_DAY_MS + 1).past).toBe(true);
  });
});

describe('attempts, refresh and auto-submit', () => {
  it('a reload (serialise → parse) keeps answers, current question and the original deadline', () => {
    let a = newAttempt(full, [], 5000, 12);
    a = saveAndNext(selectDraft(a, 'A'));
    const store = { ...emptyStore(), attempts: [a] };
    const reloaded = parseStore(JSON.stringify(store), papers).attempts[0];
    expect(reloaded.deadline).toBe(a.deadline);
    expect(reloaded.states[0].saved).toBe('A');
    expect(reloaded.current).toBe(1);
  });
  it('an expired attempt is auto-submitted on load with only saved answers, at the deadline time', () => {
    let a = newAttempt(full, [], 0, 12);
    a = saveAndNext(selectDraft(a, 'A'));
    a = selectDraft(a, 'A'); // unsaved draft on Q2
    const { store, changed } = finaliseExpired({ ...emptyStore(), attempts: [a] }, papers, a.deadline + 99999);
    const f = store.attempts[0];
    expect(changed).toBe(true);
    expect(f.autoSubmitted).toBe(true);
    expect(f.submittedAt).toBe(a.deadline);
    expect(f.result?.correct).toBe(1);
    expect(f.states[1].draft).toBeNull();
    expect(f.result?.timeUsedMs).toBe(170 * 60000);
  });
  it('an attempt still within its deadline is left running', () => {
    const a = newAttempt(full, [], 0, 12);
    expect(finaliseExpired({ ...emptyStore(), attempts: [a] }, papers, 1000).changed).toBe(false);
  });
  it('finalise is idempotent and snapshots the skip limit chosen at the start', () => {
    const a = newAttempt(sec, [], 0, 8);
    expect(a.skipLimit).toBe(2);
    const f = finalise(a, sec, 1000, false);
    expect(f.result?.skipLimit).toBe(2);
    expect(finalise(f, sec, 99999, true)).toBe(f);
  });
  it('rejects malformed stored data and unknown papers; defaults the skip setting to 12', () => {
    expect(parseStore('not json', papers).attempts).toEqual([]);
    const bad = { attempts: [{ id: 'z', paperId: 'nope', startedAt: 0, deadline: 1, states: [] }], settings: { skipAllowance: 5 } };
    const s = parseStore(JSON.stringify(bad), papers);
    expect(s.attempts).toEqual([]); expect(s.settings.skipAllowance).toBe(12);
  });
  it('export → import round trip skips duplicates and rejects invalid attempts', () => {
    const a = finalise(newAttempt(full, [], 0, 12), full, 10, false);
    const store = { ...emptyStore(), attempts: [a] };
    const text = exportJson(store);
    const r1 = importJson(emptyStore(), text, papers);
    expect(r1.added).toBe(1);
    const r2 = importJson(r1.store, text, papers);
    expect(r2.skipped).toBe(1);
    const r3 = importJson(emptyStore(), JSON.stringify({ attempts: [{ id: 1 }] }), papers);
    expect(r3.rejected).toBe(1);
    expect(() => importJson(emptyStore(), '{', papers)).toThrow();
  });
});
