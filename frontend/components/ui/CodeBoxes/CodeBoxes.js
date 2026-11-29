// File: frontend/components/ui/CodeBoxes/CodeBoxes.js
// Purpose: The six boxes of a session code (3 + a dash + 3). With onChange it is the input on
//          the Join screen: a hidden text box sits on top of the boxes and takes the typing.
//          Without onChange it only shows a code, e.g. the wrong code on SM-20 (invalid = red).
// Source: docs/design/screens/SM-13.html, SM-20.html ("Session code" boxes)
// Screens: SM-13 Join, SM-20 Invalid Session Code

"use client";

import { useState } from "react";
import styles from "./CodeBoxes.module.css";

// value is the digits typed so far; onChange(digits) gets only digits, at most 6
export default function CodeBoxes({ value, onChange, invalid = false, id, label }) {
  const [focused, setFocused] = useState(false);

  // Keeps only the digits of what was typed or pasted (e.g. "482 913" -> "482913")
  function handleInput(event) {
    onChange(event.target.value.replace(/\D/g, "").slice(0, 6));
  }

  const boxes = [];
  for (let index = 0; index < 6; index++) {
    if (index === 3) {
      let dashClass = styles.dash;
      if (invalid) {
        dashClass = styles.dashBad;
      }
      boxes.push(<span key="dash" className={dashClass} aria-hidden="true" />);
    }
    const filled = index < value.length;
    const caret = onChange && focused && index === value.length;
    const classes = [styles.box];
    if (filled) {
      classes.push(styles.filled);
    }
    if (caret) {
      classes.push(styles.caret);
    }
    if (invalid) {
      classes.push(styles.invalid);
    }
    boxes.push(
      <span key={index} className={classes.join(" ")} aria-hidden="true">
        {filled && <span className={styles.digit}>{value[index]}</span>}
        {caret && <span className={styles.cursor} />}
      </span>
    );
  }

  return (
    <div className={styles.row}>
      {boxes}
      {onChange && (
        <input
          id={id}
          aria-label={label}
          className={styles.input}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={7}
          value={value}
          onChange={handleInput}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
        />
      )}
    </div>
  );
}
