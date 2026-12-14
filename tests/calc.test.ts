import { describe, expect, it } from 'vitest';
import { evaluate, formatNumber, initialCalc, press, tokenize, displayExpression, type CalcKey, type CalcState } from '../src/lib/calc';

const run = (keys: CalcKey[], s: CalcState = initialCalc()) => keys.reduce(press, s);

describe('expression evaluator', () => {
  it('sqrt(144) + 2^3 = 20', () => { expect(evaluate('sqrt(144)+2^3')).toBe(20); });
  it('precedence, brackets and associativity', () => {
    expect(evaluate('2+3×4')).toBe(14);
    expect(evaluate('(2+3)*4')).toBe(20);
    expect(evaluate('2^3^2')).toBe(512);
    expect(evaluate('-2^2')).toBe(-4);
    expect(evaluate('2^-1')).toBe(0.5);
    expect(evaluate('10/4')).toBe(2.5);
    expect(evaluate('2π')).toBeCloseTo(2 * Math.PI, 12);
    expect(evaluate('3(4+1)')).toBe(15);
    expect(evaluate('(1+2')).toBe(3); // unclosed bracket at the end is closed automatically
  });
  it('percent, functions (degrees), constants', () => {
    expect(evaluate('50%')).toBe(0.5);
    expect(evaluate('200×15%')).toBe(30);
    expect(evaluate('sin(30)')).toBeCloseTo(0.5, 12);
    expect(evaluate('cos(60)')).toBeCloseTo(0.5, 12);
    expect(evaluate('tan(45)')).toBeCloseTo(1, 12);
    expect(evaluate('sin(180)')).toBe(0);
    expect(evaluate('log(1000)')).toBeCloseTo(3, 12);
    expect(evaluate('ln(e)')).toBe(1);
    expect(evaluate('pi')).toBe(Math.PI);
  });
  it('math errors', () => {
    expect(() => evaluate('1/0')).toThrow(/divide by zero/);
    expect(() => evaluate('sqrt(-4)')).toThrow();
    expect(() => evaluate('log(0)')).toThrow();
    expect(() => evaluate('tan(90)')).toThrow();
    expect(() => evaluate('2+')).toThrow();
  });
  it('rejects anything outside the calculator grammar (no code execution)', () => {
    expect(() => tokenize('alert(1)')).toThrow();
    expect(() => evaluate('constructor')).toThrow();
    expect(() => evaluate('1;2')).toThrow();
    expect(() => evaluate('Math.PI')).toThrow();
  });
});

describe('keypad', () => {
  it('√ 144 ) + 2 xʸ 3 = shows 20', () => {
    const s = run(['sqrt', '1', '4', '4', ')', '+', '2', 'xʸ', '3', '=']);
    expect(s.result).toBe('20'); expect(s.error).toBeNull();
  });
  it('x², 1/x and ±', () => {
    expect(run(['1', '2', 'x²', '=']).result).toBe('144');
    expect(run(['8', '1/x']).result).toBe('0.125');
    expect(run(['5', '+', '3', '±', '=']).result).toBe('2');
    expect(run(['5', '±', '±', '=']).result).toBe('5');
    expect(run(['4', '=', '±']).result).toBe('−4');
  });
  it('an operator after "=" continues from the result; a digit starts afresh', () => {
    expect(run(['6', '×', '7', '=', '+', '1', '=']).result).toBe('43');
    expect(run(['6', '×', '7', '=', '9', '=']).result).toBe('9');
  });
  it('a second operator replaces the first, except a unary minus', () => {
    expect(run(['6', '+', '×', '2', '=']).result).toBe('12');
    expect(run(['6', '×', '−', '2', '=']).result).toBe('−12');
  });
  it('memory keys', () => {
    let s = run(['5', 'M+', 'C', '3', 'M+', 'C']);
    expect(s.memory).toBe(8);
    s = run(['MR', '×', '2', '='], s);
    expect(s.result).toBe('16');
    s = run(['C', '6', 'M−', 'MC'], s);
    expect(s.memory).toBe(0);
  });
  it('backspace, CE and C', () => {
    expect(displayExpression(run(['1', '2', '3', 'BS']).tokens)).toBe('12');
    expect(displayExpression(run(['sqrt', 'BS']).tokens)).toBe('');
    expect(displayExpression(run(['5', '+', '1', '2', 'CE']).tokens)).toBe('5 +');
    const c = run(['9', 'M+', '5', 'C']);
    expect(c.tokens).toEqual([]); expect(c.memory).toBe(9);
  });
  it('errors are shown, not thrown, and the next key recovers', () => {
    const s = run(['1', '÷', '0', '=']);
    expect(s.error).toMatch(/divide by zero/);
    expect(run(['2', '='], s).result).toBe('2');
  });
  it('only one decimal point per number', () => { expect(run(['1', '.', '.', '5', '=']).result).toBe('1.5'); expect(run(['.', '5', '=']).result).toBe('0.5'); });
  it('formats to 12 significant digits', () => { expect(formatNumber(0.1 + 0.2)).toBe('0.3'); expect(formatNumber(1 / 3)).toBe('0.333333333333'); });
});
