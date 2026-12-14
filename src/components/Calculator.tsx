import { useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import { displayExpression, initialCalc, press, type CalcKey } from '../lib/calc';

const ROWS: CalcKey[][] = [
  ['MC', 'MR', 'M+', 'M−', 'BS'],
  ['sin', 'cos', 'tan', 'log', 'ln'],
  ['π', 'e', 'x²', 'xʸ', 'sqrt'],
  ['(', ')', '%', '1/x', 'CE'],
  ['7', '8', '9', '÷', 'C'],
  ['4', '5', '6', '×', '±'],
  ['1', '2', '3', '−', '='],
  ['0', '.', '+'],
];
const LABEL: Partial<Record<CalcKey, string>> = { sqrt: '√', BS: '⌫', '1/x': '1/x', 'xʸ': 'xʸ', 'x²': 'x²' };
const ARIA: Partial<Record<CalcKey, string>> = { sqrt: 'square root', BS: 'backspace', 'xʸ': 'power', 'x²': 'square', '±': 'change sign', '−': 'minus', '×': 'multiply', '÷': 'divide', '=': 'equals' };

/** Draggable on-screen scientific calculator (degrees). */
export function Calculator({ onClose }: { onClose: () => void }) {
  const [s, setS] = useState(initialCalc);
  const [pos, setPos] = useState({ x: Math.max(16, window.innerWidth - 640), y: 120 });
  const drag = useRef<{ dx: number; dy: number } | null>(null);
  const k = (key: CalcKey) => setS((x) => press(x, key));

  const onDown = (e: RPointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    drag.current = { dx: e.clientX - pos.x, dy: e.clientY - pos.y };
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    setPos({ x: Math.min(Math.max(0, e.clientX - drag.current.dx), window.innerWidth - 120), y: Math.min(Math.max(0, e.clientY - drag.current.dy), window.innerHeight - 60) });
  };
  return (
    <div className="calc" role="dialog" aria-label="Scientific calculator" style={{ left: pos.x, top: pos.y }}
      onKeyDown={(e) => { const map: Record<string, CalcKey> = { Enter: '=', Backspace: 'BS', Escape: 'C', '*': '×', '/': '÷', '-': '−', '+': '+', '^': 'xʸ' };
        const key = (/^[0-9.()%]$/.test(e.key) ? e.key : map[e.key]) as CalcKey | undefined; if (key) { e.preventDefault(); k(key); } }}>
      <div className="calc-title" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={() => { drag.current = null; }}>
        <span>Scientific Calculator <span className="muted small">(degrees)</span></span>
        <button type="button" className="calc-close" onClick={onClose} aria-label="Close calculator">×</button>
      </div>
      <div className="calc-display" aria-live="polite">
        <div className="calc-expr" data-testid="calc-expr">{displayExpression(s.tokens) || ' '}</div>
        <div className="calc-result" data-testid="calc-result">{s.error ?? s.result}</div>
        <div className="calc-mem muted small">{s.memory !== 0 ? 'M' : ' '}</div>
      </div>
      <div className="calc-keys">
        {ROWS.flat().map((key) => (
          <button key={key} type="button" className={`ck${/^[0-9.]$/.test(key) ? ' ck-num' : ''}${key === '=' ? ' ck-eq' : ''}${key === 'C' || key === 'CE' ? ' ck-clr' : ''}`}
            onClick={() => k(key)} aria-label={ARIA[key] ?? key} data-key={key}>{LABEL[key] ?? key}</button>
        ))}
      </div>
    </div>
  );
}
