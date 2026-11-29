// File: frontend/app/instructor/activity-bank/_editor/PreviewScreen.js
// Purpose: The projector in the activity preview: join line, timer, question and the bars
//          of the preview votes. It uses the dark projector theme.
// Source: docs/design/screens/QZ-03.html (projector panel)
// Screens: POL-03, TF-03, QZ-03

import ResultBars from "@/components/activity/ResultBars/ResultBars";
import styles from "./Preview.module.css";

// Returns "0:20" for 20 seconds, or "No limit"
function timerText(duration) {
  if (duration === null) {
    return "No limit";
  }
  return Math.floor(duration / 60) + ":" + String(duration % 60).padStart(2, "0");
}

// content is the activity's content; bars are [{ label, count }] from the preview votes
export default function PreviewScreen({ content, bars }) {
  return (
    <div className={styles.screen} data-theme="dark">
      <span className={styles.screenTop}>
        <span className={styles.joinLine}>interactly.app/join · 482 913</span>
        <span className={styles.timer}>{timerText(content.duration)}</span>
      </span>
      <span className={styles.screenQuestion}>{content.question || "Your question appears here"}</span>
      <ResultBars bars={bars} />
    </div>
  );
}
