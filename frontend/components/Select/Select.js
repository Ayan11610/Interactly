// File: frontend/components/Select/Select.js
// Purpose: The design-system drop-down with a label, an optional hint and a chevron.
// Source: docs/design/system/components.d.ts (SelectProps), components.css (.ix-select)
// Screens: IAM-12 (Language, Time zone) and later forms

"use client";

import { useId } from "react";
import Icon from "@/components/Icon/Icon";
import styles from "./Select.module.css";

// options is a list of strings or { value, label }. Any other prop goes to the <select>.
export default function Select({ label, hint, options, id, ...selectProps }) {
  const autoId = useId();
  const selectId = id || autoId;
  const hintId = selectId + "-hint";

  return (
    <div className={styles.field}>
      {label && (
        <label htmlFor={selectId} className={styles.label}>
          {label}
        </label>
      )}
      <span className={styles.control}>
        <select
          id={selectId}
          className={styles.select}
          aria-describedby={hint ? hintId : undefined}
          {...selectProps}
        >
          {options.map((option) => {
            let value = option;
            let text = option;
            if (typeof option !== "string") {
              value = option.value;
              text = option.label;
            }
            return (
              <option key={value} value={value}>
                {text}
              </option>
            );
          })}
        </select>
        <span className={styles.chevron}>
          <Icon name="chevron-down" />
        </span>
      </span>
      {hint && (
        <span id={hintId} className={styles.hint}>
          {hint}
        </span>
      )}
    </div>
  );
}
