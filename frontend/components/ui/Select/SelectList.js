// File: frontend/components/ui/Select/SelectList.js
// Purpose: The open list of a Select: one row per option, the highlighted row in lemon and a
//          tick next to the chosen one. The highlighted row is scrolled into view as the
//          arrow keys move it.
// Source: docs/design/system/components.css (.ix-select), design tokens (border, shadow, tint)
// Screens: every screen with a Select

"use client";

import { useEffect, useRef } from "react";
import Icon from "@/components/ui/Icon/Icon";
import styles from "./Select.module.css";

// items = [{ value, label }]; chosen / active are row numbers; onChoose(index) picks a row
export default function SelectList({ id, items, chosen, active, onHover, onChoose }) {
  const listRef = useRef(null);

  // Keeps the highlighted row visible inside the list
  useEffect(() => {
    const row = listRef.current ? listRef.current.children[active] : null;
    if (row) {
      row.scrollIntoView({ block: "nearest" });
    }
  }, [active]);

  return (
    <ul id={id} role="listbox" className={styles.list} ref={listRef}>
      {items.map((item, index) => {
        let rowClass = styles.option;
        if (index === active) {
          rowClass = rowClass + " " + styles.optionActive;
        }
        if (index === chosen) {
          rowClass = rowClass + " " + styles.optionChosen;
        }
        return (
          <li
            key={item.value}
            id={id + "-" + index}
            role="option"
            aria-selected={index === chosen}
            className={rowClass}
            onMouseEnter={() => onHover(index)}
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => onChoose(index)}
          >
            <span>{item.label}</span>
            {index === chosen && <Icon name="check" size={18} strokeWidth={2.4} />}
          </li>
        );
      })}
    </ul>
  );
}
