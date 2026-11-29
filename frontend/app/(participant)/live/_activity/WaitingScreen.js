// File: frontend/app/(participant)/live/_activity/WaitingScreen.js
// Purpose: After answering (or when time runs out, or the host locks answers): "Answer sent, B · Queue, locked in" and
//          "Results show when the host closes it", or "Time's up" with no answer. A poll with
//          live bars also shows how the room is voting.
// Source: docs/design/screens/POL-06.html, TF-06.html, QZ-06.html (answer sent, time's up)
// Screens: POL-06, TF-06, QZ-06 (waiting for results)
// Diagram: sequence 5.5.4 (<<Submission Confirmed>>)

import Badge from "@/components/ui/Badge/Badge";
import ResultBars from "@/components/activity/ResultBars/ResultBars";
import { letters } from "@/utils/activityContent";
import { makeBars } from "@/utils/runLabels";
import styles from "./Activity.module.css";

// Returns "B · Queue" style text for the picked options
export function pickedText(activity, choices) {
  const parts = [];
  for (const index of choices) {
    parts.push(letters[index] + " · " + activity.options[index].text);
  }
  return parts.join(", ");
}

// myAnswer is { choices } or null; results are live poll counts or null; locked = the host
// stopped answers and holds the results back
export default function WaitingScreen({ activity, myAnswer, results, locked = false }) {
  return (
    <div className={styles.screen}>
      <h1 className={styles.question}>{activity.question}</h1>
      <div className={styles.sheet}>
        {myAnswer ? (
          <>
            <Badge tone="mint">Answer sent</Badge>
            <p className={styles.sheetTitle}>{pickedText(activity, myAnswer.choices)}, locked in</p>
          </>
        ) : (
          <>
            <Badge tone="lemon">{locked ? "Answers locked" : "Time's up"}</Badge>
            <p className={styles.sheetTitle}>No answer sent</p>
          </>
        )}
        <p className={styles.tip}>{locked ? "Answers are locked. Results show soon." : "Results show when the host closes the activity."}</p>
      </div>
      {results && <ResultBars bars={makeBars(activity, results.counts)} />}
    </div>
  );
}
