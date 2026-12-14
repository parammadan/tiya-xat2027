// On-screen scientific calculator: a small recursive-descent evaluator over a fixed token set.
// Nothing is ever passed to eval/Function; any character outside the grammar is rejected.

export type Token = string;
const FUNCS = ['sqrt', 'log', 'ln', 'sin', 'cos', 'tan'] as const;
type Func = typeof FUNCS[number];
const BINARY = ['+', '−', '×', '÷', '^'];

export class CalcError extends Error {}

const isNum = (t: Token | undefined) => t !== undefined && /^(\d+\.?\d*|\.\d+)$/.test(t);
const isFunc = (t: Token | undefined) => t !== undefined && t.endsWith('(') && FUNCS.includes(t.slice(0, -1) as Func);
const startsPrimary = (t: Token | undefined) => t !== undefined && (isNum(t) || t === 'π' || t === 'e' || t === '(' || isFunc(t));

/** Splits a typed expression ("sqrt(144)+2^3") into calculator tokens. Throws on anything else. */
export function tokenize(src: string): Token[] {
  const out: Token[] = [];
  let i = 0;
  const s = src.replace(/\s+/g, '');
  while (i < s.length) {
    const rest = s.slice(i);
    const num = rest.match(/^(\d+\.?\d*|\.\d+)/);
    if (num) { out.push(num[1]); i += num[1].length; continue; }
    const fn = rest.match(/^(sqrt|√|log|ln|sin|cos|tan)\(/);
    if (fn) { out.push(`${fn[1] === '√' ? 'sqrt' : fn[1]}(`); i += fn[0].length; continue; }
    if (rest.startsWith('pi')) { out.push('π'); i += 2; continue; }
    const c = s[i];
    const map: Record<string, Token> = { '+': '+', '-': '−', '−': '−', '*': '×', '×': '×', '/': '÷', '÷': '÷', '^': '^', '(': '(', ')': ')', '%': '%', 'π': 'π', 'e': 'e' };
    if (map[c]) { out.push(map[c]); i++; continue; }
    throw new CalcError(`Unexpected "${c}"`);
  }
  return out;
}

const DEG = Math.PI / 180;
function applyFunc(f: Func, x: number): number {
  switch (f) {
    case 'sqrt': if (x < 0) throw new CalcError('Invalid input'); return Math.sqrt(x);
    case 'log': if (x <= 0) throw new CalcError('Invalid input'); return Math.log10(x);
    case 'ln': if (x <= 0) throw new CalcError('Invalid input'); return Math.log(x);
    case 'sin': return Math.sin(x * DEG);
    case 'cos': return Math.cos(x * DEG);
    case 'tan': if (Math.abs(Math.cos(x * DEG)) < 1e-12) throw new CalcError('Invalid input'); return Math.tan(x * DEG);
  }
}

/** Evaluates calculator tokens. Trigonometric functions use degrees. Unclosed brackets at the end are closed automatically. */
export function evaluateTokens(tokens: Token[]): number {
  let p = 0;
  const peek = () => tokens[p];
  const take = () => tokens[p++];
  const closeParen = () => { if (peek() === ')') take(); else if (peek() !== undefined) throw new CalcError('Syntax error'); };

  function expr(): number {
    let v = term();
    while (peek() === '+' || peek() === '−') { const op = take(); const r = term(); v = op === '+' ? v + r : v - r; }
    return v;
  }
  function term(): number {
    let v = unary();
    for (;;) {
      if (peek() === '×' || peek() === '÷') {
        const op = take(); const r = unary();
        if (op === '÷' && r === 0) throw new CalcError('Cannot divide by zero');
        v = op === '×' ? v * r : v / r;
      } else if (startsPrimary(peek())) v *= unary(); // implicit multiplication: 2π, 3(4), 2sqrt(9)
      else return v;
    }
  }
  function unary(): number {
    if (peek() === '−') { take(); return -unary(); }
    if (peek() === '+') { take(); return unary(); }
    return power();
  }
  function power(): number {
    const base = postfix();
    if (peek() === '^') { take(); return Math.pow(base, unary()); } // right-associative
    return base;
  }
  function postfix(): number {
    let v = primary();
    while (peek() === '%') { take(); v /= 100; }
    return v;
  }
  function primary(): number {
    const t = take();
    if (t === undefined) throw new CalcError('Incomplete expression');
    if (isNum(t)) return parseFloat(t);
    if (t === 'π') return Math.PI;
    if (t === 'e') return Math.E;
    if (t === '(') { const v = expr(); closeParen(); return v; }
    if (isFunc(t)) { const v = expr(); closeParen(); return applyFunc(t.slice(0, -1) as Func, v); }
    throw new CalcError('Syntax error');
  }

  if (!tokens.length) return 0;
  const v = expr();
  if (p < tokens.length) throw new CalcError('Syntax error');
  if (!Number.isFinite(v)) throw new CalcError('Math error');
  return Math.abs(v) < 1e-12 ? 0 : v;
}

export function evaluate(src: string): number { return evaluateTokens(tokenize(src)); }

/** Up to 12 significant digits, without trailing zeros. */
export function formatNumber(v: number): string {
  if (v === 0) return '0';
  const s = String(Number(v.toPrecision(12)));
  return s.replace(/^-/, '−');
}
const toToken = (v: number) => (v < 0 ? ['−', formatNumber(-v)] : [formatNumber(v)]);

// ---------------- Keypad state machine ----------------
export interface CalcState { tokens: Token[]; result: string; memory: number; error: string | null; justEvaluated: boolean }
export const initialCalc = (): CalcState => ({ tokens: [], result: '0', memory: 0, error: null, justEvaluated: false });

export type CalcKey =
  | '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '.'
  | '+' | '−' | '×' | '÷' | '(' | ')' | '%' | 'π' | 'e'
  | 'sqrt' | 'log' | 'ln' | 'sin' | 'cos' | 'tan' | 'x²' | 'xʸ' | '1/x' | '±'
  | 'MC' | 'MR' | 'M+' | 'M−' | 'BS' | 'C' | 'CE' | '=';

function current(s: CalcState): number { return evaluateTokens(s.tokens); }
function fresh(s: CalcState): CalcState { return s.justEvaluated || s.error ? { ...s, tokens: [], justEvaluated: false, error: null } : s; }
/** After "=", an operator continues from the result. */
function cont(s: CalcState): CalcState { return s.justEvaluated ? { ...s, justEvaluated: false, error: null } : { ...s, error: null }; }

export function press(s: CalcState, key: CalcKey): CalcState {
  const last = s.tokens[s.tokens.length - 1];
  try {
    if (/^[0-9.]$/.test(key)) {
      const t = fresh(s); const l = t.tokens[t.tokens.length - 1];
      if (isNum(l)) {
        if (key === '.' && l.includes('.')) return t;
        return { ...t, tokens: [...t.tokens.slice(0, -1), l === '0' && key !== '.' ? key : l + key] };
      }
      return { ...t, tokens: [...t.tokens, key === '.' ? '0.' : key] };
    }
    switch (key) {
      case '+': case '×': case '÷': case '−': case 'xʸ': {
        const op = key === 'xʸ' ? '^' : key;
        const t = cont(s); const l = t.tokens[t.tokens.length - 1];
        if (l === undefined || l === '(' || isFunc(l)) return op === '−' ? { ...t, tokens: [...t.tokens, '−'] } : t;
        if (BINARY.includes(l)) {
          // "5 × −" is a unary minus; any other operator after an operator replaces it.
          if (op === '−' && l !== '−') return { ...t, tokens: [...t.tokens, '−'] };
          return { ...t, tokens: [...t.tokens.slice(0, -1), op] };
        }
        return { ...t, tokens: [...t.tokens, op] };
      }
      case 'x²': { const t = cont(s); if (!t.tokens.length) return t; return { ...t, tokens: [...t.tokens, '^', '2'] }; }
      case '(': { const t = fresh(s); return { ...t, tokens: [...t.tokens, '('] }; }
      case ')': {
        const opens = s.tokens.filter((x) => x === '(' || isFunc(x)).length, closes = s.tokens.filter((x) => x === ')').length;
        if (opens <= closes || s.justEvaluated) return s;
        return { ...s, tokens: [...s.tokens, ')'] };
      }
      case '%': { const t = cont(s); if (!t.tokens.length) return t; return { ...t, tokens: [...t.tokens, '%'] }; }
      case 'π': case 'e': { const t = fresh(s); return { ...t, tokens: [...t.tokens, key] }; }
      case 'sqrt': case 'log': case 'ln': case 'sin': case 'cos': case 'tan': { const t = fresh(s); return { ...t, tokens: [...t.tokens, `${key}(`] }; }
      case '1/x': {
        const v = current(s);
        if (v === 0) throw new CalcError('Cannot divide by zero');
        const r = 1 / v;
        return { ...s, tokens: toToken(r), result: formatNumber(r), justEvaluated: true, error: null };
      }
      case '±': {
        if (isNum(last)) {
          const before = s.tokens[s.tokens.length - 2];
          const before2 = s.tokens[s.tokens.length - 3];
          const unaryBefore = before === '−' && (before2 === undefined || BINARY.includes(before2) || before2 === '(' || isFunc(before2));
          const tokens = unaryBefore ? [...s.tokens.slice(0, -2), last] : [...s.tokens.slice(0, -1), '−', last];
          // Right after "=", the sign change applies to the shown result.
          return s.justEvaluated ? { ...s, tokens, result: formatNumber(evaluateTokens(tokens)) } : { ...s, tokens };
        }
        const v = -current(s);
        return { ...s, tokens: toToken(v), result: formatNumber(v), justEvaluated: true, error: null };
      }
      case 'MC': return { ...s, memory: 0 };
      case 'MR': { const t = fresh(s); const l = t.tokens[t.tokens.length - 1]; const base = isNum(l) ? t.tokens.slice(0, -1) : t.tokens; return { ...t, tokens: [...base, ...toToken(t.memory)] }; }
      case 'M+': { const v = current(s); return { ...s, memory: s.memory + v, result: formatNumber(v) }; }
      case 'M−': { const v = current(s); return { ...s, memory: s.memory - v, result: formatNumber(v) }; }
      case 'BS': {
        if (s.justEvaluated || s.error) return { ...s, tokens: [], justEvaluated: false, error: null, result: '0' };
        if (isNum(last) && last.length > 1) return { ...s, tokens: [...s.tokens.slice(0, -1), last.slice(0, -1)] };
        return { ...s, tokens: s.tokens.slice(0, -1) };
      }
      case 'CE': {
        if (s.justEvaluated || s.error) return { ...s, tokens: [], justEvaluated: false, error: null, result: '0' };
        // Clear Entry: removes only the number being typed; the rest of the expression stays.
        return isNum(last) ? { ...s, tokens: s.tokens.slice(0, -1) } : s;
      }
      case 'C': return { ...initialCalc(), memory: s.memory };
      case '=': {
        if (!s.tokens.length) return s;
        const v = current(s);
        return { ...s, tokens: toToken(v), result: formatNumber(v), justEvaluated: true, error: null };
      }
    }
  } catch (e) {
    return { ...s, error: e instanceof CalcError ? e.message : 'Error', justEvaluated: true };
  }
  return s;
}

/** Text shown on the expression line. */
export function displayExpression(tokens: Token[]): string {
  return tokens.map((t) => (t === 'sqrt(' ? '√(' : BINARY.includes(t) && t !== '^' ? ` ${t} ` : t)).join('').replace(/\s+/g, ' ').trim();
}
