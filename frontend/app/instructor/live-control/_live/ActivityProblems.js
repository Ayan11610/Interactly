// File: frontend/app/instructor/live-control/_live/ActivityProblems.js
// Purpose: Shown on the control panel instead of "Start activity" when the activity on screen
//          is not finished: how many problems it has, the list, and a button to fix it.
// Source: docs/design/screens/ERR-37.html
// Screens: ERR-37 Invalid Activity Configuration

"use client";

import { useRouter } from "next/navigation";
import InlineError from "@/components/feedback/InlineError/InlineError";
import styles from "./LiveControl.module.css";

// missing is the list from the backend (e.g. ["the question", "the correct answer"]);
// activityId opens the right editor
export default function ActivityProblems({ missing, activityId }) {
  const router = useRouter();
  let title = "This activity has 1 problem";
  if (missing.length !== 1) {
    title = "This activity has " + missing.length + " problems";
  }

  return (
    <InlineError title={title} actionLabel="Fix in editor" onAction={() => router.push("/instructor/activity-bank/" + activityId)}>
      <ul className={styles.problems}>
        {missing.map((item, index) => (
          <li key={index}>It still needs {item}.</li>
        ))}
      </ul>
    </InlineError>
  );
}
