import type { Group, Paper, Question } from '../types';
import { Html } from './common';

export const groupOf = (paper: Paper, q: Question): Group | undefined => (q.groupId ? paper.groups.find((g) => g.id === q.groupId) : undefined);
/** A question uses the split view when its group has shared text (passage, caselet, poem, data set). */
export const isSplit = (paper: Paper, q: Question) => !!groupOf(paper, q)?.hasBody;

/** Left pane: the shared text of a group. */
export function GroupPane({ group }: { group: Group }) {
  return (
    <div className="group-text">
      <div className="panel-label">{group.heading}</div>
      {group.directionsHtml && <Html className="directions" html={group.directionsHtml} />}
      <Html className="group-body" html={group.bodyHtml} />
    </div>
  );
}

interface Props {
  paper: Paper;
  q: Question;
  value: string | null;
  onToggle?: (key: string) => void;
  readOnly?: boolean;
  review?: { response: string | null };
}

/** Question text and the five options. Clicking the selected option again deselects it. */
export function QuestionBody({ paper, q, value, onToggle, readOnly, review }: Props) {
  const g = groupOf(paper, q);
  return (
    <div className="question">
      {g && !g.hasBody && <div className="q-label">{g.heading}</div>}
      <Html className="stem" html={q.stemHtml} />
      <div className="options" role="radiogroup" aria-label={`Options for question ${q.number}`}>
        {q.options.map((o) => {
          const checked = value === o.key;
          let rv = '';
          if (review) {
            if (o.key === q.answer) rv = ' opt-correct';
            else if (review.response === o.key) rv = ' opt-wrong';
          }
          return (
            <label key={o.key} className={`option${checked ? ' opt-selected' : ''}${rv}`} data-key={o.key}>
              <input type="radio" name={`q${q.idx}`} value={o.key} checked={checked} disabled={readOnly}
                onChange={() => undefined} onClick={() => onToggle?.(o.key)} />
              <span className="opt-key">({o.key})</span>
              <Html as="span" className="opt-text" html={o.html} />
              {review && o.key === q.answer && <span className="opt-badge ok">Correct answer</span>}
              {review && review.response === o.key && o.key !== q.answer && <span className="opt-badge bad">Your answer</span>}
              {review && review.response === o.key && o.key === q.answer && <span className="opt-badge ok2">Your answer</span>}
            </label>
          );
        })}
      </div>
    </div>
  );
}
