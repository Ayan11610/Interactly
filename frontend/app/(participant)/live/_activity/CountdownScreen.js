// File: frontend/app/(participant)/live/_activity/CountdownScreen.js
// Purpose: The few seconds before answers open: the activity type, its question count and
//          timer, and a big 3, 2, 1.
// Source: docs/design/screens/CAS-02.html
// Screens: CAS-02 Activity starting countdown

import Badge from "@/components/ui/Badge/Badge";
import { getActivityTypeLabel } from "@/utils/activityTypes";
import styles from "./Activity.module.css";

// activity is the one about to start; countdown is the whole seconds left
export default function CountdownScreen({ activity, countdown }) {
  let tip = "Pick an answer, then tap Submit.";
  if (activity.activityType === "poll") {
    tip = "Pick your answer, then tap Vote.";
  }

  return (
    <div className={styles.countdown}>
      <Badge tone="peach">{getActivityTypeLabel(activity.activityType)}</Badge>
      <h1 className={styles.countdownTitle}>{activity.title}</h1>
      <span className={styles.bigNumber} aria-live="polite">
        {countdown}
      </span>
      <p className={styles.tip}>Get ready… {tip}</p>
    </div>
  );
}
