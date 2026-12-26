// Paper registry: the single list of papers the simulator imports.
// To add a paper: copy its Markdown into content/<id>/ (byte-identical), then add an entry here.
import type { SectionId } from '../src/types.ts';

export interface SectionSource {
  id: SectionId;
  /** File names inside content/<paper id>/. */
  paper: string;
  solutions: string;
  /** Number of questions expected in this section, and the first question number printed in the source. */
  expectedCount: number;
  firstNumber: number;
}

export interface PaperEntry {
  id: string;
  /** Candidate-facing display name. Never put design labels (difficulty targets, "2026-like" etc.) here. */
  title: string;
  kind: 'full' | 'sectional';
  /** Sectionals only: which section the paper belongs to (used for dashboard grouping). */
  section?: SectionId;
  /** Countdown length. Full mocks: 170 (Part 1). Sectionals: the suggested time (VALR 55, DM 50, QA 65). */
  durationMinutes: number;
  /** Sections in tab order. Full mocks list VALR, DM, QA & DI so question numbers run 1–75 continuously, as in the PDFs. */
  sections: SectionSource[];
  /** Heading in BLUEPRINT.md (and in the extracted content/KEYS.md) under which the final answer key ("1C 2A …") is recorded. */
  blueprintHeading: string;
}

export const PAPERS: PaperEntry[] = [
  {
    id: 'full1',
    title: 'XAT Full Mock 1',
    kind: 'full',
    durationMinutes: 170,
    sections: [
      { id: 'VALR', paper: 'Full1_VALR.md', solutions: 'Full1_VALR_Solutions.md', expectedCount: 26, firstNumber: 1 },
      { id: 'DM', paper: 'Full1_DM.md', solutions: 'Full1_DM_Solutions.md', expectedCount: 21, firstNumber: 27 },
      { id: 'QA', paper: 'Full1_QA.md', solutions: 'Full1_QA_Solutions.md', expectedCount: 28, firstNumber: 48 },
    ],
    blueprintHeading: '### Full Mock 1',
  },
  {
    id: 'full2',
    title: 'XAT Full Mock 2',
    kind: 'full',
    durationMinutes: 170,
    sections: [
      { id: 'VALR', paper: 'Full2_VALR.md', solutions: 'Full2_VALR_Solutions.md', expectedCount: 26, firstNumber: 1 },
      { id: 'DM', paper: 'Full2_DM.md', solutions: 'Full2_DM_Solutions.md', expectedCount: 21, firstNumber: 27 },
      { id: 'QA', paper: 'Full2_QA.md', solutions: 'Full2_QA_Solutions.md', expectedCount: 28, firstNumber: 48 },
    ],
    blueprintHeading: '### Full Mock 2',
  },
  {
    id: 'dm1',
    title: 'Decision Making Sectional 1',
    kind: 'sectional',
    section: 'DM',
    durationMinutes: 50,
    sections: [
      { id: 'DM', paper: 'DM1_QuestionPaper.md', solutions: 'DM1_Solutions.md', expectedCount: 21, firstNumber: 1 },
    ],
    blueprintHeading: '### DM Sectional 1',
  },
  {
    id: 'dm2',
    title: 'Decision Making Sectional 2',
    kind: 'sectional',
    section: 'DM',
    durationMinutes: 50,
    sections: [
      { id: 'DM', paper: 'DM2_QuestionPaper.md', solutions: 'DM2_Solutions.md', expectedCount: 21, firstNumber: 1 },
    ],
    blueprintHeading: '### DM Sectional 2',
  },
  {
    id: 'dm3',
    title: 'Decision Making Sectional 3',
    kind: 'sectional',
    section: 'DM',
    durationMinutes: 50,
    sections: [
      { id: 'DM', paper: 'DM3_QuestionPaper.md', solutions: 'DM3_Solutions.md', expectedCount: 21, firstNumber: 1 },
    ],
    blueprintHeading: '### DM Sectional 3',
  },
  {
    id: 'qa1',
    title: 'QA & DI Sectional 1',
    kind: 'sectional',
    section: 'QA',
    durationMinutes: 65,
    sections: [
      { id: 'QA', paper: 'QA1_QuestionPaper.md', solutions: 'QA1_Solutions.md', expectedCount: 28, firstNumber: 1 },
    ],
    blueprintHeading: '### QA Sectional 1',
  },
  {
    id: 'qa2',
    title: 'QA & DI Sectional 2',
    kind: 'sectional',
    section: 'QA',
    durationMinutes: 65,
    sections: [
      { id: 'QA', paper: 'QA2_QuestionPaper.md', solutions: 'QA2_Solutions.md', expectedCount: 28, firstNumber: 1 },
    ],
    blueprintHeading: '### QA Sectional 2',
  },
  {
    id: 'qa3',
    title: 'QA & DI Sectional 3',
    kind: 'sectional',
    section: 'QA',
    durationMinutes: 65,
    sections: [
      { id: 'QA', paper: 'QA3_QuestionPaper.md', solutions: 'QA3_Solutions.md', expectedCount: 28, firstNumber: 1 },
    ],
    blueprintHeading: '### QA Sectional 3',
  },
  {
    id: 'valr1',
    title: 'VALR Sectional 1',
    kind: 'sectional',
    section: 'VALR',
    durationMinutes: 55,
    sections: [
      { id: 'VALR', paper: 'VALR1_QuestionPaper.md', solutions: 'VALR1_Solutions.md', expectedCount: 26, firstNumber: 1 },
    ],
    blueprintHeading: '### VALR Sectional 1',
  },
  {
    id: 'valr2',
    title: 'VALR Sectional 2',
    kind: 'sectional',
    section: 'VALR',
    durationMinutes: 55,
    sections: [
      { id: 'VALR', paper: 'VALR2_QuestionPaper.md', solutions: 'VALR2_Solutions.md', expectedCount: 26, firstNumber: 1 },
    ],
    blueprintHeading: '### VALR Sectional 2',
  },
  {
    id: 'valr3',
    title: 'VALR Sectional 3',
    kind: 'sectional',
    section: 'VALR',
    durationMinutes: 55,
    sections: [
      { id: 'VALR', paper: 'VALR3_QuestionPaper.md', solutions: 'VALR3_Solutions.md', expectedCount: 26, firstNumber: 1 },
    ],
    blueprintHeading: '### VALR Sectional 3',
  },
  {
    id: 'dm4',
    title: 'Decision Making Sectional 4',
    kind: 'sectional',
    section: 'DM',
    durationMinutes: 50,
    sections: [
      { id: 'DM', paper: 'DM4_QuestionPaper.md', solutions: 'DM4_Solutions.md', expectedCount: 21, firstNumber: 1 },
    ],
    blueprintHeading: '### DM Sectional 4',
  },
  {
    id: 'dm5',
    title: 'Decision Making Sectional 5',
    kind: 'sectional',
    section: 'DM',
    durationMinutes: 50,
    sections: [
      { id: 'DM', paper: 'DM5_QuestionPaper.md', solutions: 'DM5_Solutions.md', expectedCount: 21, firstNumber: 1 },
    ],
    blueprintHeading: '### DM Sectional 5',
  },
  {
    id: 'dm6',
    title: 'Decision Making Sectional 6',
    kind: 'sectional',
    section: 'DM',
    durationMinutes: 50,
    sections: [
      { id: 'DM', paper: 'DM6_QuestionPaper.md', solutions: 'DM6_Solutions.md', expectedCount: 21, firstNumber: 1 },
    ],
    blueprintHeading: '### DM Sectional 6',
  },
  {
    id: 'valr4',
    title: 'VALR Sectional 4',
    kind: 'sectional',
    section: 'VALR',
    durationMinutes: 55,
    sections: [
      { id: 'VALR', paper: 'VALR4_QuestionPaper.md', solutions: 'VALR4_Solutions.md', expectedCount: 26, firstNumber: 1 },
    ],
    blueprintHeading: '### VALR Sectional 4',
  },
  {
    id: 'valr5',
    title: 'VALR Sectional 5',
    kind: 'sectional',
    section: 'VALR',
    durationMinutes: 55,
    sections: [
      { id: 'VALR', paper: 'VALR5_QuestionPaper.md', solutions: 'VALR5_Solutions.md', expectedCount: 26, firstNumber: 1 },
    ],
    blueprintHeading: '### VALR Sectional 5',
  },
  {
    id: 'valr6',
    title: 'VALR Sectional 6',
    kind: 'sectional',
    section: 'VALR',
    durationMinutes: 55,
    sections: [
      { id: 'VALR', paper: 'VALR6_QuestionPaper.md', solutions: 'VALR6_Solutions.md', expectedCount: 26, firstNumber: 1 },
    ],
    blueprintHeading: '### VALR Sectional 6',
  },
  {
    id: 'wsdm',
    title: 'Weak-Spot Practice: DM',
    kind: 'sectional',
    section: 'DM',
    durationMinutes: 35,
    sections: [
      { id: 'DM', paper: 'WSDM_QuestionPaper.md', solutions: 'WSDM_Solutions.md', expectedCount: 15, firstNumber: 1 },
    ],
    blueprintHeading: '### Weak-Spot DM',
  },
  {
    id: 'wsvalr',
    title: 'Weak-Spot Practice: VALR',
    kind: 'sectional',
    section: 'VALR',
    durationMinutes: 35,
    sections: [
      { id: 'VALR', paper: 'WSVALR_QuestionPaper.md', solutions: 'WSVALR_Solutions.md', expectedCount: 15, firstNumber: 1 },
    ],
    blueprintHeading: '### Weak-Spot VALR',
  },
];
