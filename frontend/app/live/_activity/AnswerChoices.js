// File: frontend/app/live/_activity/AnswerChoices.js
// Purpose: The answers a participant can tap, drawn the way each activity type's design shows
//          them: polls as a list of rows, True / False as two big tiles side by side, and
//          quizzes as a 2 x 2 grid of coloured tiles.
// Source: docs/design/screens/POL-05.html, TF-05.html, QZ-05.html
// Screens: POL-05, TF-05, QZ-05

import AnswerTile from "@/components/AnswerTile/AnswerTile";
import PollRow from "@/components/PollRow/PollRow";
import { letters } from "@/services/activityContent";
import styles from "./Activity.module.css";

// picked is the list of chosen option numbers; onPick(index) picks or un-picks one
export default function AnswerChoices({ activity, picked, onPick }) {
  if (activity.activityType === "poll") {
    return (
      <div className={styles.rows} role="group" aria-label="Answers">
        {activity.options.map((option, index) => (
          <PollRow
            key={index}
            index={index}
            letter={letters[index]}
            text={option.text}
            selected={picked.includes(index)}
            onClick={() => onPick(index)}
          />
        ))}
      </div>
    );
  }

  let layout = styles.tiles;
  if (activity.activityType === "true_false") {
    layout = styles.tiles + " " + styles.pair;
  }
  return (
    <div className={layout} role="group" aria-label="Answers">
      {activity.options.map((option, index) => (
        <AnswerTile
          key={index}
          index={index}
          letter={letters[index]}
          text={option.text}
          selected={picked.includes(index)}
          dimmed={picked.length > 0 && !picked.includes(index)}
          onClick={() => onPick(index)}
        />
      ))}
    </div>
  );
}
