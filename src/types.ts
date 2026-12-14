export type SectionId = 'QA' | 'DM' | 'VALR';

export interface SectionMeta { short: string; long: string; suggestedMinutes: number; calculator: boolean }

/** Candidate-facing section names. Tab order comes from the paper registry (full mocks: VALR, DM, QA & DI, numbered 1–75). */
export const SECTION_META: Record<SectionId, SectionMeta> = {
  QA: { short: 'QA & DI', long: 'Quantitative Ability & Data Interpretation', suggestedMinutes: 65, calculator: true },
  DM: { short: 'Decision Making', long: 'Decision Making', suggestedMinutes: 50, calculator: false },
  VALR: { short: 'VALR', long: 'Verbal & Logical Ability', suggestedMinutes: 55, calculator: false },
};

/** A shared stimulus (passage, caselet, poem, data set) or a label-only heading (e.g. "Para jumbles"). */
export interface Group {
  id: string;
  section: SectionId;
  heading: string;
  firstQ: number | null;
  lastQ: number | null;
  directionsHtml: string;
  bodyHtml: string;
  /** True when the group has its own text, shown in the left pane. False for label-only headings. */
  hasBody: boolean;
  /** Post-test notes from the solutions file (e.g. passage structure). Never shown during a test. */
  notesTitle: string;
  notesHtml: string;
}

export interface Question {
  /** 0-based position in the paper, in tab order. */
  idx: number;
  /** Question number as printed in the source paper (solutions use this number). */
  number: number;
  section: SectionId;
  groupId: string | null;
  stemHtml: string;
  options: { key: string; html: string }[];
  answer: string;
  /** Post-test only. */
  type: string;
  difficulty: string;
  explanationHeading: string;
  explanationHtml: string;
}

export interface PaperSection {
  id: SectionId;
  first: number; // first idx
  count: number;
  firstNumber: number;
  lastNumber: number;
  /** Post-test notes from the solutions file (marking, how the section is keyed). */
  notesHtml: string;
}

export interface Paper {
  id: string;
  title: string;
  kind: 'full' | 'sectional';
  section: SectionId | null;
  durationMinutes: number;
  questionCount: number;
  sections: PaperSection[];
  groups: Group[];
  questions: Question[];
}

/** Per-question state during an attempt (XAT/TCS palette semantics). */
export interface QState {
  visited: boolean;
  /** Response saved via "Save & Next" or "Mark for Review & Next". Only saved responses are evaluated. */
  saved: string | null;
  /** Unsaved selection on screen. Discarded if the candidate navigates away without saving. */
  draft: string | null;
  marked: boolean;
  timeMs: number;
}

export type QStatus = 'notVisited' | 'notAnswered' | 'answered' | 'marked' | 'answeredMarked';

export interface SectionBound { id: SectionId; first: number; count: number }

export interface SectionResult { score: number; correct: number; incorrect: number; unattempted: number; questions: number; timeMs: number }

export interface ResultSnapshot {
  score: number;
  /** Score before the skip penalty. */
  rawScore: number;
  correct: number;
  incorrect: number;
  unattempted: number;
  attempted: number;
  skipLimit: number;
  penalisedSkips: number;
  skipPenalty: number;
  accuracy: number;
  timeUsedMs: number;
  sections: Partial<Record<SectionId, SectionResult>>;
}

export interface Attempt {
  id: string;
  paperId: string;
  attemptNo: number;
  startedAt: number;
  deadline: number;
  submittedAt: number | null;
  autoSubmitted: boolean;
  /** 0-based index of the question on screen. */
  current: number;
  sections: SectionBound[];
  /** Last question viewed in each section, so a section tab returns there. */
  lastInSection: Partial<Record<SectionId, number>>;
  states: QState[];
  lastTickAt: number;
  /** Base skip allowance chosen on the dashboard (8 or 12) when the attempt started. */
  skipAllowance: number;
  /** Effective allowance for this paper (pro-rated for sectionals). */
  skipLimit: number;
  result: ResultSnapshot | null;
}
