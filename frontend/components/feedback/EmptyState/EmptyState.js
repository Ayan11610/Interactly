// File: frontend/components/feedback/EmptyState/EmptyState.js
// Purpose: The one shared "nothing here yet" box: a dashed card with the monitor drawing,
//          a title, a short line of text and an optional button. Pages only change the text.
// Source: docs/design/screens/ST-11.html (No Presentations Available)
// Screens: ST-11, ST-12, GEN-01 (empty lists) and the "Coming in a later phase" page

import { MonitorDoodle } from "@/components/ui/Doodles/Doodles";
import Button from "@/components/ui/Button/Button";
import styles from "./EmptyState.module.css";

// actionLabel + actionHref (a link) or onAction (a click handler) add the yellow button.
// compact = smaller, for use inside a card. children are shown under the button.
export default function EmptyState({ title, text, actionLabel, actionHref, onAction, compact = false, children }) {
  let boxClass = styles.box;
  let drawingSize = 150;
  let headingClass = styles.title;
  if (compact) {
    boxClass = styles.box + " " + styles.compact;
    drawingSize = 96;
    headingClass = styles.title + " " + styles.compactTitle;
  }

  return (
    <div className={boxClass}>
      <MonitorDoodle size={drawingSize} />
      <h2 className={headingClass}>{title}</h2>
      {text && <p className={styles.text}>{text}</p>}
      {actionLabel && (
        <Button href={actionHref} onClick={onAction} variant="primary" size="md">
          {actionLabel}
        </Button>
      )}
      {children}
    </div>
  );
}
