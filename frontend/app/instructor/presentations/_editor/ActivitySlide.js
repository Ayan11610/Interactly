// File: frontend/app/instructor/presentations/_editor/ActivitySlide.js
// Purpose: An activity slide on the editor canvas: the activity type chip and its name.
//          The questions and answer tiles are added by the activity editors in step 8.
// Source: docs/design/screens/IS-04.html (slide canvas with the quiz)
// Screens: IS-04 Presentation Editor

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
      <p className={styles.note}>The questions for this activity are added in the activity editor.</p>
    </div>
  );
}
