// End-to-end checks against the production build, driven by real Chrome (playwright-core + system Chrome).
// Usage: npm run build && npm run e2e      (E2E_URL=<deployed url> npm run e2e runs against a live site instead)
import { spawn } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';
import { chromium } from 'playwright-core';
import PAPERS from '../src/data/papers.json' with { type: 'json' };

const PORT = 4173;
const LIVE = process.env.E2E_URL || '';
const BASE = LIVE || `http://localhost:${PORT}/tiya-xat2027/`;
const CHROME = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const SHOTS = new URL('./screenshots/', import.meta.url).pathname;
const KEY = 'tiya-xat2027.v1';
rmSync(SHOTS, { recursive: true, force: true });
mkdirSync(SHOTS, { recursive: true });

// Everything paper-specific is derived from the imported registry (src/data/papers.json), so adding a paper needs no e2e edit.
const SECTION_ORDER = ['QA', 'DM', 'VALR'];
const SHORT = { QA: 'QA & DI', DM: 'Decision Making', VALR: 'VALR' };
const FULLS = PAPERS.filter((p) => p.kind === 'full');
const SECTIONALS = SECTION_ORDER.flatMap((s) => PAPERS.filter((p) => p.kind === 'sectional' && p.section === s));
const CARD_ORDER = [...FULLS, ...SECTIONALS].map((p) => p.id);
const SEC_GROUPS = new Set(SECTIONALS.map((p) => p.section)).size;
const allowance = (n, count) => Math.round((n * count) / 75);
const FULL1 = PAPERS.find((p) => p.id === 'full1');
const key = (n) => FULL1.questions.find((q) => q.number === n).answer;
const wrong = (n) => 'ABCDE'.split('').find((k) => k !== key(n));
let attempts = 0;

const results = [];
const check = (name, ok, detail = '') => { results.push({ name, ok, detail }); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`); };
/** Design labels and solution text that must never be visible during a test. */
const INTERNAL = /2026-like|2024-hard|2024-style|\b(?:difficulty|traps?|question type)\s*:|\bdistractors?\b|blind solv|audit trail|Answer:|Why [A-E]:|\|\s*(?:Easy|Moderate|Difficult)\s*\||DONE 20/i;
const NOTE = /Aspiring XLRI Student|closer to the dream/i;

let server = null;
if (!LIVE) {
  server = spawn('npx', ['vite', 'preview', '--port', String(PORT), '--strictPort'], { stdio: 'pipe' });
  await new Promise((res, rej) => {
    const t = setTimeout(() => rej(new Error('preview server did not start')), 20000);
    server.stdout.on('data', (d) => { if (String(d).includes(String(PORT))) { clearTimeout(t); res(); } });
  });
}
console.log(`Testing ${BASE}`);

const browser = await chromium.launch({ executablePath: CHROME, headless: true });
const ctx = await browser.newContext({ viewport: { width: 1366, height: 768 } });
const page = await ctx.newPage();
const errors = [];
const badResponses = [];
const assetUrls = new Set();
const watch = (p) => {
  p.on('pageerror', (e) => errors.push(String(e)));
  p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  p.on('response', (r) => { if (r.status() >= 400) badResponses.push(`${r.status()} ${r.url()}`); if (/\/assets\//.test(r.url())) assetUrls.add(`${r.status()} ${r.url().split('/').pop()}`); });
  p.on('requestfailed', (r) => badResponses.push(`FAILED ${r.url()}`));
};
watch(page);

const tile = (n) => page.getByRole('button', { name: new RegExp(`^Question ${n}:`) });
const status = async (n) => tile(n).getAttribute('data-status');
const qno = async () => (await page.locator('[data-testid="qno"]').innerText()).trim();
const opt = (k) => page.locator(`.pane.right label.option[data-key="${k}"]`);
const btn = (name) => page.getByRole('button', { name, exact: true });
const activeTab = async () => (await page.locator('.section-tab.active').innerText()).trim();
const fits = async (p = page) => p.evaluate(() => ({ w: document.documentElement.scrollWidth, h: document.documentElement.scrollHeight, iw: innerWidth, ih: innerHeight }));
const secs = (s) => s.split(':').map(Number).reduce((a, x) => a * 60 + x, 0);
const bodyText = async (p = page) => p.locator('body').innerText();

async function begin(paperId, p = page) {
  await p.goto(`${BASE}#/paper/${paperId}`);
  const start = p.getByRole('button', { name: 'I am ready to begin' });
  await start.waitFor();
  const disabledFirst = await start.isDisabled();
  await p.locator('.agree input').check();
  await start.click();
  await p.waitForSelector('[data-testid="timer"]');
  return disabledFirst;
}
async function submitNow() {
  await btn('Submit').click();
  await btn('Yes, submit').click();
  await page.waitForSelector('[data-testid="score"]');
}
/** Extra checks for specific papers' content, run while that sectional is open (skipped if the paper is absent). */
const EXTRA = {
  dm1: async () => { await tile(3).click(); check('dm1: numbered provision list renders inside the question', (await page.locator('.pane.right .stem ol li').count()) === 5); },
  qa1: async () => { await tile(8).click(); check('qa1 set: table and bullet list in the left pane', (await page.locator('.pane.left table').count()) === 1 && (await page.locator('.pane.left ul li').count()) >= 3); },
  valr1: async () => {
    await tile(16).click(); check('valr1 poem keeps its line breaks', (await page.locator('.pane.left blockquote br').count()) >= 5);
    await tile(21).click(); check('valr1 grammar item: numbered sentences, full width', (await page.locator('.pane.left').count()) === 0 && (await page.locator('.pane.right .stem ol li').count()) >= 5);
  },
};
async function setDeadline(offsetMs) {
  await page.evaluate(([k, off]) => {
    const s = JSON.parse(localStorage.getItem(k)); const a = s.attempts.find((x) => x.submittedAt === null); a.deadline = Date.now() + off; localStorage.setItem(k, JSON.stringify(s));
  }, [KEY, offsetMs]);
}

try {
  // ---------- 1. Dashboard ----------
  await page.goto(BASE);
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  check('Dashboard title', (await page.title()) === 'TIYA MADAN | XAT 2027');
  const cards = await page.locator('.mock-card').evaluateAll((els) => els.map((e) => e.getAttribute('data-paper')));
  check(`Dashboard lists all ${PAPERS.length} registered papers, full mocks first, then sectionals by section (QA, DM, VALR)`, cards.join() === CARD_ORDER.join(), cards.join());
  const dash = await page.locator('body').textContent();
  const missingTitles = PAPERS.filter((p) => !dash.includes(p.title)).map((p) => p.title);
  check('Display names shown for every paper', missingTitles.length === 0, missingTitles.join(', '));
  check(`Sectionals grouped by section (${SEC_GROUPS} groups)`, (await page.locator('.sec-group').count()) === SEC_GROUPS);
  check('Personal note on the dashboard', dash.includes('Aspiring XLRI Student | XAT 2027') && dash.includes('Every question you solve brings you one step closer to the dream.'));
  check('Countdown to XAT day shown', /3 January 2027, 2:00 PM IST/.test(await page.locator('[data-testid="countdown"]').textContent()));
  check('No internal labels on the dashboard', !INTERNAL.test(dash), (dash.match(INTERNAL) || [''])[0]);
  check('Skip allowance defaults to N = 12', await page.locator('[data-testid="skip-12"]').isChecked());
  const badAllow = [];
  for (const p of SECTIONALS) if (!(await page.locator(`.mock-card[data-paper="${p.id}"]`).innerText()).includes(`Pro-rated skip allowance\n${allowance(12, p.questionCount)}`)) badAllow.push(p.id);
  check('Every sectional card shows round(12 × questions / 75) as its skip allowance', badAllow.length === 0, badAllow.join(', '));
  await page.screenshot({ path: SHOTS + '01-dashboard.png', fullPage: true });
  let f = await fits(); check('Dashboard: no horizontal scroll at 1366', f.w <= f.iw, JSON.stringify(f));

  // ---------- 2. Instructions page ----------
  await page.goto(`${BASE}#/paper/full1`);
  await page.waitForSelector('.instructions-body');
  const instr = await bodyText();
  check('Instructions: 170-minute Part 1 lock', /Part 1 lasts 170 minutes/.test(instr) && /Part 1 locks automatically/.test(instr));
  check('Instructions: GK note', instr.includes('In the real exam, a 10-minute General Knowledge part follows Part 1; it does not count toward the percentile and is not included here'));
  check('Instructions: marking scheme and palette legend', instr.includes('−0.25') && instr.includes('−0.10') && (await page.locator('.instructions-body .legend li').count()) === 5);
  await page.screenshot({ path: SHOTS + '02-instructions.png', fullPage: true });
  const gated = await begin('full1');
  check('Start is disabled until "I have read the instructions" is ticked', gated);

  // ---------- 3. Exam: layout ----------
  const t0 = await page.locator('[data-testid="timer"]').innerText();
  check('Timer at the top right starts at 02:50:00 (170 min)', t0 === '02:50:00' || t0.startsWith('02:49:5'), t0);
  const timerBox = await page.locator('.timer').boundingBox();
  check('Timer sits in the upper-right corner', timerBox.x > 1100 && timerBox.y < 60, JSON.stringify(timerBox));
  const tabs = await page.locator('.section-tab').allInnerTexts();
  check('Section tabs: VALR, Decision Making, QA & DI (numbered 1–75)', tabs.join('|') === 'VALR|Decision Making|QA & DI', tabs.join('|'));
  check('Starts on VALR, Question No. 1', (await activeTab()) === 'VALR' && (await qno()) === 'Question No. 1');
  check('Palette shows the 26 VALR questions', (await page.locator('.palette-grid .tile').count()) === 26);
  check('No calculator in VALR', (await page.locator('[data-testid="calc-btn"]').count()) === 0);
  check('Five options (A)–(E) as radio buttons', (await page.locator('.pane.right input[type="radio"]').count()) === 5);
  check('Candidate panel shows Tiya Madan with an avatar', (await page.locator('.palette-candidate').innerText()).includes('Tiya Madan') && (await page.locator('.palette-candidate svg').count()) === 1);
  check('Buttons present: Mark for Review & Next, Clear Response, Save & Next', (await btn('Mark for Review & Next').count()) + (await btn('Clear Response').count()) + (await btn('Save & Next').count()) === 3);
  await page.screenshot({ path: SHOTS + '03-exam-start.png' });
  f = await fits(); check('Exam fits 1366×768 without page scroll', f.w <= f.iw && f.h <= f.ih, JSON.stringify(f));
  let txt = await bodyText();
  check('No internal labels visible during the exam', !INTERNAL.test(txt), (txt.match(INTERNAL) || [''])[0]);
  check('Personal note absent from the exam page', !NOTE.test(txt));
  check('No answers or solutions visible during the test', (await page.locator('.explanation, .opt-correct, .opt-badge').count()) === 0);

  // ---------- 4. Palette status transitions ----------
  check('Q1 opened → Not Answered; Q2 → Not Visited', (await status(1)) === 'notAnswered' && (await status(2)) === 'notVisited');
  await opt(key(1)).click();
  await btn('Save & Next').click();
  check('Save & Next → Q1 Answered (green)', (await status(1)) === 'answered');
  check('Save & Next moved to Question No. 2', (await qno()) === 'Question No. 2');
  await opt('A').click();
  await tile(4).click();
  check('Unsaved selection discarded on navigation → Q2 Not Answered (red)', (await status(2)) === 'notAnswered');
  await btn('Mark for Review & Next').click();
  check('Mark for Review without an answer → Q4 Marked for Review (purple)', (await status(4)) === 'marked');
  await opt(key(5)).click();
  await btn('Mark for Review & Next').click();
  check('Mark for Review with an answer → Q5 Answered & Marked (purple + tick)', (await status(5)) === 'answeredMarked');
  const tick = await tile(5).evaluate((el) => getComputedStyle(el, '::after').content);
  check('Answered & Marked tile carries the green tick badge', tick.includes('✓'), tick);
  await opt('B').click();
  check('Selecting an option checks its radio', await page.locator('.pane.right input[value="B"]').isChecked());
  await opt('B').click();
  check('Clicking the selected option again deselects it', !(await page.locator('.pane.right input[value="B"]').isChecked()) && (await page.locator('.pane.right .opt-selected').count()) === 0);
  await tile(1).click();
  await btn('Clear Response').click();
  check('Clear Response → Q1 Not Answered and radio cleared', (await status(1)) === 'notAnswered' && (await page.locator('.pane.right input:checked').count()) === 0);
  await opt(key(1)).click();
  await btn('Save & Next').click();
  check('Re-saved Q1 → Answered', (await status(1)) === 'answered');
  const legend = await page.locator('.palette .legend').innerText();
  check('Legend shows counts for all five statuses', ['Answered', 'Not Answered', 'Not Visited', 'Marked for Review', 'Answered & Marked for Review'].every((s) => legend.includes(s)));
  await page.screenshot({ path: SHOTS + '04-palette-statuses.png' });

  // ---------- 5. Calculator (QA only) ----------
  await page.locator('.section-tab[data-section="QA"]').click();
  check('QA & DI tab → Question No. 48, 28 palette tiles', (await qno()) === 'Question No. 48' && (await page.locator('.palette-grid .tile').count()) === 28);
  check('Calculator button visible in QA & DI', await page.locator('[data-testid="calc-btn"]').isVisible());
  await page.locator('[data-testid="calc-btn"]').click();
  for (const k of ['sqrt', '1', '4', '4', ')', '+', '2', 'xʸ', '3', '=']) await page.locator(`.calc button[data-key="${k}"]`).click();
  const calcResult = await page.locator('[data-testid="calc-result"]').innerText();
  check('Calculator: sqrt(144) + 2^3 = 20', calcResult === '20', calcResult);
  await page.screenshot({ path: SHOTS + '05-calculator.png' });
  const before = await page.locator('.calc').boundingBox();
  await page.mouse.move(before.x + 60, before.y + 12); await page.mouse.down(); await page.mouse.move(before.x - 140, before.y + 80, { steps: 5 }); await page.mouse.up();
  const after = await page.locator('.calc').boundingBox();
  check('Calculator panel is draggable', Math.abs(after.x - before.x) > 100, `${Math.round(before.x)} → ${Math.round(after.x)}`);

  // ---------- 6. Zoom ----------
  const fs = async () => page.locator('.pane.right .stem').evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
  const fs0 = await fs();
  await page.locator('[data-testid="zoom-in"]').click();
  const fs1 = await fs();
  await page.locator('[data-testid="zoom-out"]').click(); await page.locator('[data-testid="zoom-out"]').click();
  const fs2 = await fs();
  check('Zoom in enlarges and zoom out shrinks the question text', fs1 > fs0 && fs2 < fs0, `${fs0} → ${fs1} → ${fs2}`);
  await page.locator('[data-testid="zoom-in"]').click();

  // ---------- 7. Question Paper and Instructions ----------
  await page.locator('[data-testid="qp-btn"]').click();
  const qp = page.locator('[data-testid="qp-modal"]');
  check('Question Paper lists all 28 questions of the current section, read-only', (await qp.locator('.qp-q').count()) === 28 && (await qp.locator('input').count()) === 0 && (await qp.innerText()).includes('Question No. 75'));
  await page.screenshot({ path: SHOTS + '06-question-paper.png' });
  await qp.getByRole('button', { name: 'Close' }).click();
  await page.locator('[data-testid="instr-btn"]').click();
  check('Instructions button opens the instructions', (await page.locator('[data-testid="instr-modal"]').innerText()).includes('General Knowledge part follows Part 1'));
  await page.locator('[data-testid="instr-modal"]').getByRole('button', { name: 'Close' }).click();

  // ---------- 8. Sections, split view, calculator visibility ----------
  await page.locator('.section-tab[data-section="VALR"]').click();
  check('VALR tab returns to the last VALR question viewed (Q2), tab highlighted, 26 tiles', (await qno()) === 'Question No. 2' && (await activeTab()) === 'VALR' && (await page.locator('.palette-grid .tile').count()) === 26);
  check('Calculator hidden (and closed) in VALR', (await page.locator('[data-testid="calc-btn"]').count()) === 0 && (await page.locator('.calc').count()) === 0);
  check('Passage in a left scrollable pane, question on the right', (await page.locator('.pane.left .panel-label').innerText()).startsWith('Passage 1') && await page.locator('.pane.left').evaluate((el) => getComputedStyle(el).overflowY === 'auto'));
  await page.screenshot({ path: SHOTS + '07-exam-valr-passage.png' });
  await tile(16).click();
  check('Poem keeps its line breaks in the left pane', (await page.locator('.pane.left blockquote br').count()) >= 10);
  await tile(19).click();
  check('Para jumble is a standalone question at full width', (await page.locator('.pane.left').count()) === 0 && (await page.locator('.q-label').innerText()).startsWith('Para jumbles'));
  await page.locator('.section-tab[data-section="DM"]').click();
  check('DM tab → Question No. 27 with Caselet 1 on the left; no calculator', (await qno()) === 'Question No. 27' && (await page.locator('.pane.left .panel-label').innerText()).startsWith('Caselet 1') && (await page.locator('[data-testid="calc-btn"]').count()) === 0);
  await opt(wrong(27)).click(); await btn('Save & Next').click(); // wrong answer (−0.25)
  await page.locator('.section-tab[data-section="VALR"]').click();
  check('Section tab returns to the last question viewed there (Q19)', (await qno()) === 'Question No. 19');
  await page.locator('.section-tab[data-section="QA"]').click();
  await tile(66).click();
  check('Data set with a table shown in the left pane', (await page.locator('.pane.left table').count()) === 1);
  await page.screenshot({ path: SHOTS + '08-exam-qa-set-table.png' });

  // ---------- 9. Scroll arrows and palette collapse ----------
  await page.locator('.section-tab[data-section="DM"]').click();
  while (!(await page.locator('[data-testid="zoom-in"]').isDisabled())) await page.locator('[data-testid="zoom-in"]').click();
  const pane = page.locator('[data-testid="qpane"]');
  const scrollable = await pane.evaluate((el) => el.scrollHeight > el.clientHeight);
  await page.locator('[data-testid="to-bottom"]').click(); await page.waitForTimeout(700);
  const down = await pane.evaluate((el) => el.scrollTop);
  await page.locator('[data-testid="to-top"]').click(); await page.waitForTimeout(700);
  const up = await pane.evaluate((el) => el.scrollTop);
  check('Down / up arrows jump to the bottom / top of the question area', scrollable && down > 0 && up === 0, `scrollable=${scrollable} down=${down} up=${up}`);
  for (let i = 0; i < 4; i++) await page.locator('[data-testid="zoom-out"]').click();
  const w0 = (await page.locator('.exam-main').boundingBox()).width;
  await page.locator('[data-testid="palette-toggle"]').click();
  const w1 = (await page.locator('.exam-main').boundingBox()).width;
  check('">" collapses the palette and widens the question area', (await page.locator('.palette').count()) === 0 && w1 > w0 + 200, `${w0} → ${w1}`);
  await page.screenshot({ path: SHOTS + '09-palette-collapsed.png' });
  await page.locator('[data-testid="palette-toggle"]').click();
  check('"<" restores the palette', (await page.locator('.palette').count()) === 1);

  // ---------- 10. Save & Next across sections ----------
  await page.locator('.section-tab[data-section="VALR"]').click();
  await tile(26).click();
  await btn('Save & Next').click();
  check('Save & Next on the last VALR question (Q26) → first DM question (Q27)', (await activeTab()) === 'Decision Making' && (await qno()) === 'Question No. 27');
  await tile(47).click();
  await btn('Save & Next').click();
  check('Save & Next on the last DM question (Q47) → first QA question (Q48)', (await activeTab()) === 'QA & DI' && (await qno()) === 'Question No. 48');
  await tile(75).click();
  await btn('Save & Next').click();
  check('Save & Next on Q75 → back to Question No. 1', (await activeTab()) === 'VALR' && (await qno()) === 'Question No. 1');
  await page.locator('.section-tab[data-section="QA"]').click();
  await tile(60).click();

  // ---------- 11. Refresh mid-exam ----------
  await page.waitForTimeout(2200);
  const tBefore = await page.locator('[data-testid="timer"]').innerText();
  const deadlineBefore = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)).attempts.find((a) => a.submittedAt === null).deadline, KEY);
  await page.reload();
  await page.waitForSelector('[data-testid="timer"]');
  const tAfter = await page.locator('[data-testid="timer"]').innerText();
  const deadlineAfter = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)).attempts.find((a) => a.submittedAt === null).deadline, KEY);
  check('Refresh keeps the deadline (timer not reset)', deadlineAfter === deadlineBefore && secs(tAfter) <= secs(tBefore) && tAfter !== '02:50:00', `${tBefore} → ${tAfter}`);
  check('Refresh keeps the current question', (await qno()) === 'Question No. 60');
  await page.locator('.section-tab[data-section="VALR"]').click();
  check('Refresh keeps answers and statuses', (await status(1)) === 'answered' && (await status(4)) === 'marked' && (await status(5)) === 'answeredMarked' && (await status(2)) === 'notAnswered');

  // ---------- 12. Submit → result → review ----------
  await btn('Submit').click();
  const sum = page.locator('[data-testid="submit-summary"]');
  const sumText = await sum.innerText();
  check('Submit confirmation shows a per-section summary', (await sum.locator('tbody tr').count()) === 3 && ['Answered', 'Not Answered', 'Marked for Review', 'Not Visited'].every((s) => sumText.includes(s)));
  await page.screenshot({ path: SHOTS + '10-submit-summary.png' });
  await btn('Yes, submit').click();
  await page.waitForSelector('[data-testid="score"]');
  attempts++;
  // Saved: Q1 and Q5 (answered & marked) correct, Q27 wrong. 72 unattempted, allowance 12 → 60 × −0.10.
  const score = await page.locator('[data-testid="score"]').innerText();
  check('Score = 2 − 0.25 − 6.0 = −4.25', score === '−4.25', score);
  check('Skip penalty shown: −6 (60 × −0.10)', (await page.locator('[data-testid="skip-penalty"]').innerText()).includes('60 × −0.10'));
  const secRows = await page.locator('[data-testid="section-table"] tbody tr').count();
  check('Per-section table with time spent', secRows === 4 && (await page.locator('[data-testid="section-table"]').innerText()).includes('Time spent'));
  {
    const wa = decodeURIComponent((await page.locator('[data-testid="send-whatsapp"]').getAttribute('href')).split('text=')[1] || '');
    const mail = await page.locator('[data-testid="send-email"]').getAttribute('href');
    check('Send-to-Param: WhatsApp text carries score, sections and wrong list', wa.includes('XAT Full Mock 1') && wa.includes('Score: -4.25 / 75') && (wa.match(/^- /gm) || []).length === 3 && wa.includes('Wrong: 27'), wa.split('\n')[3]);
    check('Send-to-Param: email link addressed to Param, under 2,000 chars', mail.startsWith('mailto:paramm1202@gmail.com?subject=') && mail.length < 2000, String(mail.length));
    await page.locator('[data-testid="send-result"]').screenshot({ path: SHOTS + '11b-send-result.png' });
  }
  check('Question table lists all 75 questions with time per question', (await page.locator('[data-testid="qtable"] tbody tr').count()) === 75);
  const resText = await page.locator('main').textContent();
  check('No percentile or rank shown', !/percentile:|rank:|\d+(\.\d+)? percentile/i.test(resText));
  check('Personal note shown on the result page', resText.includes('Aspiring XLRI Student | XAT 2027') && resText.includes('closer to the dream'));
  await page.screenshot({ path: SHOTS + '11-result.png', fullPage: true });
  f = await fits(); check('Result: no horizontal scroll', f.w <= f.iw);
  const attemptId = page.url().split('/').pop();

  await page.goto(`${BASE}#/exam/${attemptId}`);
  await page.waitForTimeout(400);
  check('Submitted attempt cannot be reopened for editing', page.url().includes('#/result/'));

  await page.goto(`${BASE}#/review/${attemptId}`);
  await page.waitForSelector('.explanation');
  check('Review opens on Q1 with its solution explanation and key', (await page.locator('.explanation').first().innerText()).length > 120 && (await page.locator('[data-testid="key"]').innerText()) === key(1));
  await page.locator('[data-filter-outcome="incorrect"]').click();
  check('Wrong filter lists exactly Q27', (await page.locator('.review-qnav .qchip').allInnerTexts()).join(',') === '27');
  check('Review marks the correct option and the wrong answer', (await page.locator('.opt-correct').count()) === 1 && (await page.locator('.opt-wrong').count()) === 1);
  await page.locator('[data-filter-outcome="correct"]').click();
  check('Correct filter lists Q1 and Q5', (await page.locator('.review-qnav .qchip').allInnerTexts()).join(',') === '1,5');
  await page.locator('[data-filter-outcome="unattempted"]').click();
  check('Skipped filter lists 72 questions', (await page.locator('.review-qnav .qchip').count()) === 72);
  await page.locator('[data-filter-section="QA"]').click();
  check('Section filter narrows to QA & DI (28 skipped)', (await page.locator('.review-qnav .qchip').count()) === 28);
  await page.locator('[data-filter-outcome="all"]').click();
  await page.locator('.review-qnav .qchip', { hasText: /^73$/ }).click();
  check('Set question without its own explanation shows the set solution', (await page.locator('details.notes[open]').innerText()).includes('Each team plays 4 matches'));
  await page.locator('[data-filter-section="all"]').click();
  await page.locator('.review-qnav .qchip', { hasText: /^1$/ }).click();
  check('Review is read-only', await page.locator('.option input').first().isDisabled());
  await page.screenshot({ path: SHOTS + '12-review.png' });
  f = await fits(); check('Review fits 1366 width', f.w <= f.iw);

  // ---------- 13. Sectionals (every sectional in the registry) ----------
  const first = SECTIONALS[0];
  await page.goto(`${BASE}#/paper/${first.id}`);
  check(`${first.id} instructions show the suggested-time label and pro-rated allowance ${allowance(12, first.questionCount)}`, (await bodyText()).includes('suggested time; XAT has no sectional limit') && (await page.locator('[data-testid="pretest-details"]').innerText()).includes(`Pro-rated skip allowance\t${allowance(12, first.questionCount)}`));
  // One sectional is left to expire while away, another expires on screen; the rest are submitted.
  const awayId = (SECTIONALS.find((p) => p.section === 'DM') || first).id;
  const liveId = SECTIONALS.filter((p) => p.id !== awayId).at(-1)?.id;
  for (const p of SECTIONALS) {
    await begin(p.id);
    const isQA = p.section === 'QA';
    const t = secs(await page.locator('[data-testid="timer"]').innerText());
    const tabsS = (await page.locator('.section-tab').allInnerTexts()).join('|');
    check(`${p.id}: ${p.questionCount} tiles, one ${SHORT[p.section]} tab, ${isQA ? 'calculator' : 'no calculator'}, timer ${p.durationMinutes} min`,
      (await page.locator('.palette-grid .tile').count()) === p.questionCount && tabsS === SHORT[p.section]
      && (await page.locator('[data-testid="calc-btn"]').count()) === (isQA ? 1 : 0) && t <= p.durationMinutes * 60 && t >= p.durationMinutes * 60 - 15, `${tabsS} ${t}s`);
    check(`${p.id}: opens on Question No. ${p.questions[0].number}`, (await qno()) === `Question No. ${p.questions[0].number}`);
    const bad = [];
    for (const g of p.groups.filter((x) => x.hasBody)) {
      await tile(g.firstQ).click();
      const left = page.locator('.pane.left');
      if ((await left.count()) !== 1) { bad.push(`${g.firstQ}:no pane`); continue; }
      if (g.bodyHtml.includes('<table>') && (await left.locator('table').count()) === 0) bad.push(`${g.firstQ}:table`);
      if (g.bodyHtml.includes('<blockquote>') && (await left.locator('blockquote').count()) === 0) bad.push(`${g.firstQ}:blockquote`);
      if (g.bodyHtml.includes('<li>') && (await left.locator('li').count()) === 0) bad.push(`${g.firstQ}:list`);
    }
    check(`${p.id}: every shared text (${p.groups.filter((x) => x.hasBody).length}) shows in the left pane with its tables/lists`, bad.length === 0, bad.join(', '));
    txt = await bodyText();
    check(`${p.id}: no internal labels or personal note during the exam`, !INTERNAL.test(txt) && !NOTE.test(txt), (txt.match(INTERNAL) || [''])[0]);
    if (EXTRA[p.id]) await EXTRA[p.id]();
    await page.screenshot({ path: SHOTS + `13-exam-${p.id}.png` });
    if (p.id === awayId) {
      await setDeadline(-1000);
      await page.reload();
      await page.waitForSelector('[data-testid="score"]', { timeout: 8000 });
      check(`${p.id}: return after the deadline → attempt auto-submitted and result shown`, (await page.locator('main').innerText()).includes('submitted automatically'));
      const blanks = p.questionCount - allowance(12, p.questionCount); const pen = Math.round(blanks * 10) / 100; // blanks × 0.10
      check(`${p.id} all blank: ${blanks} × −0.10 = −${pen}`, (await page.locator('[data-testid="score"]').innerText()) === (pen ? `−${pen}` : '0'));
    } else if (p.id === liveId) {
      await setDeadline(3000);
      await page.reload();
      await page.waitForSelector('[data-testid="timer"]');
      await page.waitForURL(/#\/result\//, { timeout: 9000 });
      check(`${p.id}: timer reaching 00:00:00 auto-submits the open test`, page.url().includes('#/result/'));
    } else {
      await submitNow();
    }
    attempts++;
  }

  // Last-five-minute warning
  await begin('full1');
  await setDeadline(120000);
  await page.reload();
  await page.waitForSelector('.warn-strip');
  check('Last-five-minute warning (red timer + strip)', (await page.locator('.timer-warn').count()) === 1);
  await submitNow();
  attempts++;

  // ---------- 14. Settings and performance ----------
  await page.goto(BASE);
  await page.locator('[data-testid="skip-8"]').check();
  check(`Skip allowance N = 8 → ${first.id} card shows pro-rated ${allowance(8, first.questionCount)}`, (await page.locator(`.mock-card[data-paper="${first.id}"]`).innerText()).includes(`Pro-rated skip allowance\n${allowance(8, first.questionCount)}`));
  await page.reload();
  check('Skip setting persists across reload', await page.locator('[data-testid="skip-8"]').isChecked());
  await page.locator('[data-testid="skip-12"]').check();
  check(`Dashboard attempt history lists the latest completed attempts (${Math.min(attempts, 10)} of ${attempts})`, (await page.locator('[data-testid="history"] tbody tr').count()) === Math.min(attempts, 10));
  await page.goto(`${BASE}#/progress`);
  await page.waitForSelector('.graph svg');
  check(`Performance graph and attempts table (${attempts} attempts)`, (await page.locator('.graph circle').count()) === attempts && (await page.locator('[data-testid="all-attempts"] tbody tr').count()) === attempts);
  {
    const t = await page.locator('[data-testid="by-type"]').innerText();
    const n = await page.locator('[data-testid="by-type"] tbody tr').count();
    check('Performance: by-question-type table covers all three sections', n >= 10 && ['Reading comprehension', 'IF-TRUE', 'DI and reasoning sets'].every((x) => t.includes(x)) && !/Other/.test(t), `${n} rows`);
  }
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: /Export attempt history/ }).click()]);
  const dlPath = await download.path();
  check('Export produces a JSON download', download.suggestedFilename().endsWith('.json'));
  await page.evaluate((k) => localStorage.setItem(k, JSON.stringify({ version: 1, attempts: [], settings: { skipAllowance: 12 } })), KEY);
  await page.reload();
  await page.locator('[data-testid="import-file"]').setInputFiles(dlPath);
  await page.waitForSelector('.notice');
  check('Import restores the exported attempts', (await page.locator('.notice').innerText()).startsWith(`Imported ${attempts} attempt(s)`));
  await page.screenshot({ path: SHOTS + '15-performance.png', fullPage: true });
  f = await fits(); check('Performance: no horizontal scroll', f.w <= f.iw);

  // ---------- 15. Other viewports ----------
  const ctx2 = await browser.newContext({ viewport: { width: 1280, height: 720 } });
  const p2 = await ctx2.newPage(); watch(p2);
  await p2.goto(BASE);
  await begin('full1', p2);
  await p2.locator('.section-tab[data-section="VALR"]').click();
  f = await fits(p2);
  check('1280×720: exam fits without page scroll', f.w <= f.iw && f.h <= f.ih, JSON.stringify(f));
  const sn = await p2.getByRole('button', { name: 'Save & Next', exact: true }).boundingBox();
  check('1280×720: Save & Next and Submit visible', sn && sn.y + sn.height <= 720 && await p2.getByRole('button', { name: 'Submit', exact: true }).isVisible());
  await p2.screenshot({ path: SHOTS + '16-exam-1280x720.png' });
  await ctx2.close();

  const ctx3 = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  const p3 = await ctx3.newPage(); watch(p3);
  await p3.goto(BASE);
  f = await fits(p3); check('Phone 390 px: dashboard has no horizontal scroll', f.w <= f.iw + 1, JSON.stringify(f));
  await p3.screenshot({ path: SHOTS + '17-phone-dashboard.png', fullPage: true });
  await begin('full1', p3);
  await p3.locator('.section-tab[data-section="DM"]').click();
  f = await fits(p3); check('Phone 390 px: exam has no horizontal scroll', f.w <= f.iw + 1, JSON.stringify(f));
  const psn = await p3.getByRole('button', { name: 'Save & Next', exact: true }).boundingBox();
  check('Phone 390 px: Save & Next stays on screen (sticky footer)', psn && psn.y + psn.height <= 844 && psn.y > 0, JSON.stringify(psn));
  await p3.locator('label.option[data-key="D"]').click();
  await p3.getByRole('button', { name: 'Save & Next', exact: true }).click();
  check('Phone 390 px: answering works', (await p3.getByRole('button', { name: /^Question 27:/ }).getAttribute('data-status')) === 'answered');
  await p3.screenshot({ path: SHOTS + '18-phone-exam.png' });
  await p3.screenshot({ path: SHOTS + '19-phone-exam-full.png', fullPage: true });
  await ctx3.close();

  check('No console or page errors', errors.length === 0, errors.slice(0, 3).join(' | '));
  check('All requests succeeded (no 4xx/5xx or failed loads)', badResponses.length === 0, badResponses.slice(0, 5).join(' | '));
  check('JS and CSS assets loaded from the /tiya-xat2027/ base path', [...assetUrls].some((u) => u.startsWith('200') && u.endsWith('.js')) && [...assetUrls].some((u) => u.startsWith('200') && u.endsWith('.css')), [...assetUrls].join(', '));
} catch (e) {
  check('E2E run completed without exceptions', false, String(e).split('\n')[0]);
  await page.screenshot({ path: SHOTS + 'zz-failure.png' }).catch(() => undefined);
} finally {
  await browser.close();
  if (server) server.kill();
}
const failed = results.filter((r) => !r.ok);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
