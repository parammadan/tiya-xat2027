import type { ReactNode } from 'react';
import type { Paper, QStatus } from '../types';
import { SECTION_META } from '../types';
import { STATUS_LABEL, STATUS_ORDER } from '../lib/examState';

export const CANDIDATE = 'Tiya Madan';
/** Personal note shown on the dashboard and results screen only, never during a timed test. */
export const ASPIRATION = 'Aspiring XLRI Student | XAT 2027';
export const MOTTO = 'Every question you solve brings you one step closer to the dream.';
export const BRAND = 'TIYA MADAN | XAT 2027';

export function SiteHeader({ right }: { right?: ReactNode }) {
  return (
    <header className="site-header">
      <a href="#/" className="brand" aria-label="Go to dashboard">
        <span className="brand-title">{BRAND}</span>
        <span className="brand-sub">XAT Practice Examination Centre</span>
      </a>
      <nav className="site-nav">
        <a href="#/">Dashboard</a>
        <a href="#/progress">Performance</a>
        {right}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      This is a personal practice simulator for Tiya Madan. It is not an official XAT or XLRI product and is not affiliated with or endorsed by XLRI.
      Attempts are stored only in this browser on this device.
    </footer>
  );
}

/** Palette symbols follow XLRI's XAT instructions: grey square, red pointed-bottom, green pointed-top, purple circle, purple circle with a green tick. */
export function StatusTile({ status, label, onClick, current, small }: { status: QStatus; label: ReactNode; onClick?: () => void; current?: boolean; small?: boolean }) {
  const cls = `tile tile-${status}${current ? ' tile-current' : ''}${small ? ' tile-small' : ''}`;
  if (onClick) return <button type="button" className={cls} onClick={onClick} aria-label={`Question ${label}: ${STATUS_LABEL[status]}`} aria-current={current ? 'true' : undefined} data-status={status}>{label}</button>;
  return <span className={cls} aria-hidden="true" data-status={status}>{label}</span>;
}

export function Legend({ counts }: { counts?: Record<QStatus, number> }) {
  return (
    <ul className="legend">
      {STATUS_ORDER.map((s) => (
        <li key={s} data-legend={s}><StatusTile status={s} label={counts ? counts[s] : ''} small /> <span>{STATUS_LABEL[s]}</span></li>
      ))}
    </ul>
  );
}

export function Avatar({ size = 40 }: { size?: number }) {
  return (
    <svg className="avatar" width={size} height={size} viewBox="0 0 40 40" role="img" aria-label="Candidate photo placeholder">
      <rect width="40" height="40" rx="4" fill="#dfe6ee" />
      <circle cx="20" cy="15" r="7" fill="#9aabbd" />
      <path d="M6 37c1.5-8 7-12 14-12s12.5 4 14 12z" fill="#9aabbd" />
    </svg>
  );
}

export function Html({ html, className, as = 'div' }: { html: string; className?: string; as?: 'div' | 'span' | 'p' }) {
  const Tag = as;
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function pct(x: number) { return `${Math.round(x * 1000) / 10}%`; }
export function fmtDate(ms: number) {
  return new Date(ms).toLocaleString(undefined, { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}
export const sectionShort = (id: keyof typeof SECTION_META) => SECTION_META[id].short;
export function paperSubtitle(p: Paper) {
  return p.kind === 'full' ? `Full mock · ${p.sections.map((s) => SECTION_META[s.id].short).join(', ')}` : `${SECTION_META[p.section!].long} sectional`;
}
