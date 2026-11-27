// File: frontend/app/instructor/presentations/_editor/ActivitySlide.js
// Purpose: An activity slide on the editor canvas: the activity type chip and its name,
//          with a button to open the activity's own editor (question, answers, settings).
// Source: docs/design/screens/IS-04.html (slide canvas with the quiz)
// Screens: IS-04 Presentation Editor

import Button from "@/components/Button/Button";
import { activityTypes, getActivityTypeLabel } from "@/services/activityTypes";
import styles from "./Canvas.module.css";

// slide is the open activity slide (slide.activity = { title, activityType })
export default function ActivitySlide({ slide }) {
  const type = slide.activity.activityType;
  let tint = "var(--bg-sunken)";
  if (activityTypes[type]) {
    tint = activityTypes[type].tint;
  }

  return (
    <div className={styles.slide}>
      <span className={styles.typeChip} style={{ background: tint }}>
        {getActivityTypeLabel(type)}
      </span>
      <h2 className={styles.activityTitle}>{slide.activity.title}</h2>
      <p className={styles.note}>The question and answers are set in the activity editor.</p>
      <Button icon="edit" size="md" href={"/instructor/activity-bank/" + slide.activityId}>
        Edit activity
      </Button>
    </div>
  );
}
