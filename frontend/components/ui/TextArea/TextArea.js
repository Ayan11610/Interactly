// File: frontend/components/ui/TextArea/TextArea.js
// Purpose: The design-system multi-line text box with a label, an optional hint and an error.
// Source: docs/design/system/components.d.ts (TextAreaProps), components.css (.ix-textarea)
// Screens: IS-03 (Create Presentation), IS-05 (Edit Presentation Details) and later forms

"use client";

import { useId } from "react";
import styles from "./TextArea.module.css";

// Shows a labelled textarea. error replaces hint and turns the border red.
// Any other prop (value, onChange, maxLength, ...) goes straight to the <textarea>.
export default function TextArea({ label, hint, error, id, ...textareaProps }) {
  const autoId = useId();
  const inputId = id || autoId;
  const messageId = inputId + "-msg";

  let inputClass = styles.input;
  if (error) {
    inputClass = inputClass + " " + styles.invalid;
  }

  let describedBy = undefined;
  if (error || hint) {
    describedBy = messageId;
  }

  return (
    <div className={styles.field}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      <textarea
        id={inputId}
        className={inputClass}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy}
        {...textareaProps}
      />
      {error && (
        <span id={messageId} className={styles.error} role="alert">
          {error}
        </span>
      )}
      {!error && hint && (
        <span id={messageId} className={styles.hint}>
          {hint}
        </span>
      )}
    </div>
  );
}
