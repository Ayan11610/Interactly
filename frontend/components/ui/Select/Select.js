// File: frontend/components/ui/Select/Select.js
// Purpose: The design-system drop-down with a label, an optional hint and a chevron. The list
//          that opens is our own (bordered, hard shadow, lemon highlight) instead of the
//          browser's grey menu, so it matches the rest of the UI. It works with the mouse and
//          the keyboard (arrows, Home / End, Enter or Space to pick, Escape to close).
//          onChange gets { target: { value } }, like a normal <select>, so pages read
//          event.target.value as before.
// Source: docs/design/system/components.d.ts (SelectProps), components.css (.ix-select)
// Screens: IAM-12 (Language, Time zone), SM-02, IS-04 (Add slide), POL-02 / TF-02 / QZ-02

"use client";

import { useId, useRef, useState } from "react";
import Icon from "@/components/ui/Icon/Icon";
import SelectList from "./SelectList";
import { useListClose } from "./useListClose";
import styles from "./Select.module.css";

// Turns the options (strings or { value, label }) into { value, label } objects
function normalise(options) {
  return options.map((option) => (typeof option === "string" ? { value: option, label: option } : option));
}

// options is a list of strings or { value, label }. error replaces hint and turns the border red.
export default function Select({ label, hint, error, options, id, value, onChange, disabled, name }) {
  const autoId = useId();
  const selectId = id || autoId;
  const hintId = selectId + "-hint";
  const listId = selectId + "-list";
  const items = normalise(options);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const boxRef = useRef(null);

  let chosen = items.findIndex((item) => String(item.value) === String(value));
  if (value === undefined) {
    chosen = 0;
  }

  useListClose(open, boxRef, () => setOpen(false));

  // Opens the list with the chosen item highlighted
  function openList() {
    setActive(chosen >= 0 ? chosen : 0);
    setOpen(true);
  }

  // Picks one item, closes the list and tells the page
  function choose(index) {
    setOpen(false);
    if (onChange && index !== chosen) {
      onChange({ target: { value: items[index].value, name: name } });
    }
  }

  // Keyboard: arrows move, Enter / Space pick, Escape / Tab close
  function handleKeyDown(event) {
    const last = items.length - 1;
    if (!open && ["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
      event.preventDefault();
      openList();
      return;
    }
    if (!open) {
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActive(Math.min(active + 1, last));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive(Math.max(active - 1, 0));
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      setActive(event.key === "Home" ? 0 : last);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      choose(active);
    } else if (event.key === "Escape" || event.key === "Tab") {
      setOpen(false);
    }
  }

  let buttonClass = styles.select;
  if (error) {
    buttonClass = buttonClass + " " + styles.invalid;
  }
  const shown = chosen >= 0 ? items[chosen].label : "";

  return (
    <div className={styles.field}>
      {label && (
        <label id={selectId + "-label"} htmlFor={selectId} className={styles.label}>
          {label}
        </label>
      )}
      <span className={styles.control} ref={boxRef}>
        <button
          type="button"
          id={selectId}
          role="combobox"
          className={buttonClass}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-labelledby={label ? selectId + "-label " + selectId : undefined}
          aria-activedescendant={open ? listId + "-" + active : undefined}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={hint || error ? hintId : undefined}
          disabled={disabled}
          onClick={() => (open ? setOpen(false) : openList())}
          onKeyDown={handleKeyDown}
        >
          <span className={styles.value}>{shown}</span>
        </button>
        <span className={open ? styles.chevron + " " + styles.chevronOpen : styles.chevron}>
          <Icon name="chevron-down" />
        </span>
        {open && <SelectList id={listId} items={items} chosen={chosen} active={active} onHover={setActive} onChoose={choose} />}
      </span>
      {error && (
        <span id={hintId} className={styles.error} role="alert">
          {error}
        </span>
      )}
      {!error && hint && (
        <span id={hintId} className={styles.hint}>
          {hint}
        </span>
      )}
    </div>
  );
}
