import type { Paper } from '../types';
import { SECTION_META } from '../types';
import { Legend } from './common';
import { formatClock } from '../lib/timer';

/** Official-style general instructions (modelled on XLRI's "Important Instructions" for the XAT CBT). */
export function InstructionsBody({ paper, skipLimit, skipAllowance }: { paper: Paper; skipLimit: number; skipAllowance: number }) {
  const full = paper.kind === 'full';
  const hasQA = paper.sections.some((s) => s.id === 'QA');
  return (
    <div className="instructions-body">
      <h2>1. Structure and time</h2>
      {full ? (
        <ul>
          <li>The test has <strong>{paper.questionCount} questions</strong> in three sections: {paper.sections.map((s) => `${SECTION_META[s.id].long} (${s.count})`).join(', ')}.</li>
          <li><strong>Part 1 lasts {paper.durationMinutes} minutes</strong>, shared by all three sections. You may move between sections and questions at any time, in any order.</li>
          <li>At <strong>{formatClock(paper.durationMinutes * 60000)}</strong> elapsed (when the clock reaches 00:00:00), <strong>Part 1 locks automatically</strong> and all saved answers, including those marked <em>Answered &amp; Marked for Review</em>, are submitted.</li>
          <li className="gk-note">In the real exam, a 10-minute General Knowledge part follows Part 1; it does not count toward the percentile and is not included here.</li>
        </ul>
      ) : (
        <ul>
          <li>This sectional test has <strong>{paper.questionCount} questions</strong> from {SECTION_META[paper.section!].long}.</li>
          <li>The countdown is <strong>{paper.durationMinutes} minutes</strong>: a suggested time; XAT has no sectional limit. The test is submitted automatically when it reaches 00:00:00.</li>
          <li className="gk-note">In the real exam, a 10-minute General Knowledge part follows Part 1; it does not count toward the percentile and is not included here.</li>
        </ul>
      )}
      <ul>
        <li>The countdown timer at the <strong>top right</strong> shows the time left. It turns red in the last five minutes.</li>
        <li>The clock is tied to a fixed deadline. Refreshing the page, or closing and reopening the browser, does not pause or extend it. There is no pause button.</li>
      </ul>

      <h2>2. Question palette</h2>
      <p>The question palette on the right shows the status of each question of the current section with these symbols:</p>
      <Legend />
      <ul>
        <li><em>Not Visited</em>: you have not opened the question yet. <em>Not Answered</em>: you opened it but did not save an answer.</li>
        <li><em>Answered</em>: an answer is saved and will be evaluated.</li>
        <li><em>Marked for Review</em>: no answer is saved; the question will <strong>not</strong> be evaluated.</li>
        <li><em>Answered &amp; Marked for Review</em>: an answer is saved and <strong>will</strong> be evaluated.</li>
        <li>Click <strong>&gt;</strong> to the left of the palette to collapse it and widen the question area; click <strong>&lt;</strong> to bring it back.</li>
      </ul>

      <h2>3. Navigating and answering</h2>
      <ul>
        {full && <li>Section names appear as tabs above the question area; the current section is highlighted. Click a tab to move to that section.</li>}
        <li>Click a question number in the palette to go straight to it. Each question shows <em>Question No. N</em> and five options, (A) to (E).</li>
        <li>To answer, click an option's radio button. Clicking the selected option again deselects it.</li>
        <li><strong>Save &amp; Next</strong> saves the answer and opens the next question{full ? '; on the last question of a section it opens the first question of the next section' : ''}.</li>
        <li><strong>Mark for Review &amp; Next</strong> saves the answer (if one is selected), marks the question for review, and opens the next question.</li>
        <li><strong>Clear Response</strong> removes the selected or saved answer of the current question.</li>
        <li><strong>An answer counts only once it is saved</strong> with Save &amp; Next or Mark for Review &amp; Next. If you move to another question without saving, the selection is discarded.</li>
        <li>Passages, caselets, poems and data sets appear in a scrollable pane on the left, with the question on the right.</li>
        <li>Use the magnifier icons at the top to zoom the question text in or out, and the round arrow icons to jump to the bottom or top of the question area.</li>
        <li>The <strong>Question Paper</strong> button shows all questions of the current section (read-only); the <strong>Instructions</strong> button shows these instructions.</li>
        {hasQA && <li>An on-screen scientific calculator (top right) is available <strong>only in the Quantitative Ability &amp; Data Interpretation section</strong>.</li>}
      </ul>

      <h2>4. Marking scheme</h2>
      <table className="info-table compact">
        <tbody>
          <tr><th>Correct answer</th><td>+1</td></tr>
          <tr><th>Wrong answer</th><td>−0.25</td></tr>
          <tr><th>Unattempted</th><td>0 for the first {skipLimit} unattempted questions{full ? ' in Part 1' : ''}; −0.10 for every unattempted question after that</td></tr>
        </tbody>
      </table>
      <p className="small muted">
        {full
          ? `Skip allowance: ${skipAllowance} (the 2027 revision on xatonline.in states 12; the 2026 instructions said 8). Change it on the dashboard before starting.`
          : `Pro-rated skip allowance: round(${skipAllowance} × ${paper.questionCount} / 75) = ${skipLimit}. The full-paper allowance (${skipAllowance}) can be changed on the dashboard before starting.`}
        {' '}Questions marked for review without a saved answer count as unattempted.
      </p>

      <h2>5. After the test</h2>
      <ul>
        <li>Your score, section-wise breakdown, time per question and full solutions are available as soon as you submit. Answers are never shown during the test.</li>
        <li>No percentile or rank is shown: practice data cannot support one.</li>
      </ul>
    </div>
  );
}
