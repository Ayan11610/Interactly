// File: frontend/components/feedback/InlineError/InlineError.js
// Purpose: The error box that sits inside a panel when creating or saving fails: a wiggling
//          cross, a title, a line of text and one button to try again. Forms only change
//          the words. children (optional) replaces the text, e.g. a list of problems.
// Source: docs/design/screens/ERR-31.html (inline state inside its panel), ERR-32, ERR-34,
//         ERR-35, ERR-37
// Screens: ERR-31, ERR-32, ERR-34, ERR-35, ERR-37

"use client";

import ErrorDrawing from "@/components/feedback/ErrorDrawing/ErrorDrawing";
import Button from "@/components/ui/Button/Button";
import styles from "./InlineError.module.css";

// actionLabel / onAction make the button; leave them out for a box without one
export default function InlineError({ title, text, actionLabel, onAction, busy, children }) {
  return (
    <div className={styles.box} role="alert">
      <ErrorDrawing name="cross" size={96} />
      <div className={styles.words}>
        <h3 className={styles.title}>{title}</h3>
        {text && <p className={styles.text}>{text}</p>}
        {children}
      </div>
      {actionLabel && (
        <Button variant="primary" size="md" onClick={onAction} disabled={busy}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
