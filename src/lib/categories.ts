// Maps each question's detailed type label (from the solutions key table) to a broad, candidate-facing category,
// so results can be analysed by question type across papers. No runtime imports: the analysis script uses it in Node.
export type Sec = 'QA' | 'DM' | 'VALR';

const rules: Record<Sec, [RegExp, string][]> = {
  VALR: [
    [/^RC\b|reading comprehension|passage/i, 'Reading comprehension'],
    [/poem/i, 'Poem'],
    [/cartoon/i, 'Cartoon'],
    [/para ?jumble|odd sentence|sequence/i, 'Para jumbles'],
    [/grammar|usage|incorrect sentence|correct sentence/i, 'Grammar and usage'],
    [/fill in the blank|\bFIB\b|blank/i, 'Fill in the blanks'],
    [/critical reasoning|formal logic|short paragraph|short excerpt|excerpt|contradict|must be true|assumption|inference|strengthen|weaken|paradox|conclusion|syllogism/i, 'Critical reasoning'],
  ],
  DM: [
    [/IF[- ]TRUE|most strengthen|most weaken|would change/i, 'IF-TRUE (fact that changes the decision)'],
    [/calculation|numbers|assignment|break-even/i, 'Numerical DM'],
    [/combination/i, 'Combination of provisions'],
    [/NOT appropriate|least appropriate|EXCEPT/i, 'NOT / least appropriate'],
    [/first action|first step|immediate/i, 'Best first action'],
    [/policy|long-term|root cause|plan|principle/i, 'Best policy or plan'],
    [/./, 'Best action / decision'],
  ],
  QA: [
    [/data sufficiency/i, 'Data sufficiency'],
    [/\bDI\b|caselet|\bset\b|cricket|timetable|rolling|scoring logic|tournament|coin boxes|definitely false/i, 'DI and reasoning sets'],
    [/geometry|triang|circle|tangent|chord|mensuration|quadrilateral|cube|cylind|cone|sphere|heights|inradius|intersection points|polygon|area/i, 'Geometry and mensuration'],
    [/number system|divisib|divisor|remainder|\bLCM\b|\bHCF\b|digit|trailing|factor|prime/i, 'Number system'],
    [/probab|counting|arrangement|seating|routes|permutation|combination/i, 'Probability and counting'],
    [/algebra|quadratic|log|function|inequal|linear|progression|greatest-integer|equation|polynomial|series/i, 'Algebra'],
    [/./, 'Arithmetic (percentages, ratios, TSD, work, interest)'],
  ],
};

export function categoryOf(section: Sec, type: string | undefined): string {
  const t = type ?? '';
  for (const [re, name] of rules[section]) if (re.test(t)) return name;
  return 'Other';
}
