// Wall-clock timer helpers. The deadline is stored with the attempt, so refreshing or reopening never extends it.
export const WARNING_MS = 5 * 60 * 1000;

export function makeDeadline(startedAt: number, durationMinutes: number): number {
  return startedAt + durationMinutes * 60 * 1000;
}

export function remainingMs(now: number, deadline: number): number {
  return Math.max(0, deadline - now);
}

export function isExpired(now: number, deadline: number): boolean {
  return now >= deadline;
}

export function inWarning(now: number, deadline: number): boolean {
  const r = remainingMs(now, deadline);
  return r > 0 && r <= WARNING_MS;
}

/** hh:mm:ss, rounding up so the display reads 02:50:00 at the start and 00:00:00 only at expiry. */
export function formatClock(ms: number): string {
  const total = Math.ceil(ms / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return [h, m, s].map((x) => String(x).padStart(2, '0')).join(':');
}

export function formatDuration(ms: number): string {
  const total = Math.round(ms / 1000);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (h) return `${h} h ${String(m).padStart(2, '0')} min`;
  return m ? `${m} min ${String(s).padStart(2, '0')} s` : `${s} s`;
}

/** XAT 2027: Sunday 3 January 2027, 2:00 PM IST (UTC+5:30). */
export const XAT_DAY_MS = Date.UTC(2027, 0, 3, 8, 30, 0);

export function countdownTo(target: number, now: number): { days: number; hours: number; minutes: number; past: boolean } {
  const d = target - now;
  if (d <= 0) return { days: 0, hours: 0, minutes: 0, past: true };
  const mins = Math.floor(d / 60000);
  return { days: Math.floor(mins / 1440), hours: Math.floor((mins % 1440) / 60), minutes: mins % 60, past: false };
}
