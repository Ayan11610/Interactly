// File: frontend/components/ui/Toggle/Toggle.js
// Purpose: The design-system on/off switch, shown in a row with its label and an optional
//          small description. disabled greys it out (used for "Coming soon" settings).
// Source: docs/design/system/components.d.ts (ToggleProps), components.css (.ix-toggle)
// Screens: IAM-12 (Email me about) and later settings screens

"use client";

import { useId } from "react";
import styles from "./Toggle.module.css";

// checked is the current value; onChange gets the new value (true / false)
export default function Toggle({ label, description, checked = false, onChange, disabled = false, title }) {
  const id = useId();

  // Flips the switch and tells the parent
  function handleClick() {
    if (onChange) {
      onChange(!checked);
    }
  }

  return (
    <div className={styles.row} title={title}>
      <span className={styles.labels}>
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
        {description && <span className={styles.description}>{description}</span>}
      </span>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked ? "true" : "false"}
        className={styles.toggle}
        onClick={handleClick}
        disabled={disabled}
      >
        <span className={styles.knob} />
      </button>
    </div>
  );
}
