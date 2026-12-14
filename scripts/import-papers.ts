// Imports the Markdown papers listed in scripts/papers.ts into src/data/papers.json.
// content/ holds byte-identical copies of the originals; they are read-only inputs.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PAPERS, type PaperEntry, type SectionSource } from './papers.ts';
import { parsePaper, parseSolutions, md2html, type PaperParse, type SolutionParse } from './parse.ts';
import type { Group, Paper, PaperSection, Question } from '../src/types.ts';

const here = dirname(fileURLToPath(import.meta.url));
export const CONTENT_ROOT = process.env.CONTENT_ROOT || join(here, '..', 'content');

export function sectionPaths(p: PaperEntry, s: SectionSource) {
  return { paper: join(CONTENT_ROOT, p.id, s.paper), solutions: join(CONTENT_ROOT, p.id, s.solutions) };
}

export interface ParsedSection { src: SectionSource; paperMd: string; solMd: string; paper: PaperParse; sol: SolutionParse }

export function parseSection(p: PaperEntry, s: SectionSource): ParsedSection {
  const paths = sectionPaths(p, s);
  const paperMd = readFileSync(paths.paper, 'utf8');
  const solMd = readFileSync(paths.solutions, 'utf8');
  return { src: s, paperMd, solMd, paper: parsePaper(paperMd), sol: parseSolutions(solMd) };
}

/** Joins a question's stem and its extra lines into one Markdown block. */
export const questionMarkdown = (stem: string, body: string[]) => (body.length ? `${stem}\n${body.join('\n')}` : stem);

export function buildPaper(p: PaperEntry): Paper {
  const groups: Group[] = [];
  const questions: Question[] = [];
  const sections: PaperSection[] = [];
  for (const s of p.sections) {
    const ps = parseSection(p, s);
    const keyBy = new Map(ps.sol.keyRows.map((r) => [r.number, r]));
    const groupIds = new Map<object, string>();
    ps.paper.groups.forEach((g, gi) => {
      const id = `${s.id}-g${gi + 1}`;
      groupIds.set(g, id);
      const notes = ps.sol.notes.filter((n) => g.firstQ !== null && n.numbers.length && n.numbers.every((x) => x >= g.firstQ! && x <= (g.lastQ ?? g.firstQ!)) && n.markdown.trim());
      groups.push({
        id, section: s.id, heading: g.heading, firstQ: g.firstQ, lastQ: g.lastQ,
        directionsHtml: g.directions ? md2html(g.directions) : '',
        bodyHtml: g.bodyLines.length ? md2html(g.bodyLines.join('\n')) : '',
        hasBody: g.bodyLines.length > 0,
        notesTitle: notes.map((n) => n.title).join(' · '),
        notesHtml: notes.map((n) => md2html(n.markdown)).join(''),
      });
    });
    const first = questions.length;
    for (const q of ps.paper.questions) {
      const key = keyBy.get(q.number);
      const ex = ps.sol.explanations[q.number];
      questions.push({
        idx: questions.length,
        number: q.number,
        section: s.id,
        groupId: q.group ? groupIds.get(q.group)! : null,
        stemHtml: md2html(questionMarkdown(q.stem, q.bodyLines)),
        options: q.options.map((o) => ({ key: o.key, html: md2html(o.text).replace(/^<p>|<\/p>\n?$/g, '') })),
        answer: ex ? ex.answer : key ? key.answer : '',
        type: key ? key.type : '',
        difficulty: key ? key.difficulty : '',
        explanationHeading: ex ? ex.heading : '',
        explanationHtml: ex ? md2html(ex.markdown) : '',
      });
    }
    const nums = questions.slice(first).map((q) => q.number);
    sections.push({ id: s.id, first, count: questions.length - first, firstNumber: Math.min(...nums), lastNumber: Math.max(...nums), notesHtml: md2html(ps.sol.introMarkdown) });
  }
  return { id: p.id, title: p.title, kind: p.kind, section: p.section ?? null, durationMinutes: p.durationMinutes, questionCount: questions.length, sections, groups, questions };
}

export function buildAll(): Paper[] { return PAPERS.map(buildPaper); }

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (isMain) {
  const papers = buildAll();
  const outDir = join(here, '..', 'src', 'data');
  mkdirSync(outDir, { recursive: true });
  const json = JSON.stringify(papers);
  writeFileSync(join(outDir, 'papers.json'), json);
  console.log(`Imported ${papers.length} papers, ${papers.reduce((a, m) => a + m.questions.length, 0)} questions → src/data/papers.json (${(Buffer.byteLength(json) / 1024).toFixed(0)} KB)`);
}
