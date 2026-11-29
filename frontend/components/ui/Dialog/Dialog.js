// File: frontend/components/ui/Dialog/Dialog.js
// Purpose: The design-system pop-up: a dimmed backdrop with a white box holding an icon,
//          a title, some text, optional extra content and the action buttons.
//          Escape, the close button and a click on the backdrop all call onClose.
// Source: docs/design/system/components.d.ts (DialogProps), components.css (.ix-dialog)
// Screens: POP-01 (Log out), POP-02 (Delete account) and later POP- screens

"use client";

import { useEffect, useId } from "react";
import Icon from "@/components/ui/Icon/Icon";
import styles from "./Dialog.module.css";

// title and text are shown at the top; icon and iconTint draw the square badge;
// children (e.g. a confirm field) go under the text; actions are the buttons.
export default function Dialog({ title, text, icon, iconTint, actions, onClose, children }) {
  const titleId = useId();

  // Closes the dialog when Escape is pressed
  useEffect(() => {
    function handleKey(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  // Closes only when the backdrop itself is clicked, not the box
  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  let iconStyle = undefined;
  if (iconTint) {
    iconStyle = { background: iconTint };
  }

  return (
    <div className={styles.scrim} onClick={handleBackdropClick}>
      <div role="dialog" aria-modal="true" aria-labelledby={titleId} className={styles.dialog}>
        <div className={styles.top}>
          {icon ? (
            <span className={styles.icon} style={iconStyle}>
              <Icon name={icon} size={24} />
            </span>
          ) : (
            <span />
          )}
          <button type="button" className={styles.close} aria-label="Close" onClick={onClose}>
            <Icon name="close" />
          </button>
        </div>
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
        {text && <p className={styles.text}>{text}</p>}
        {children}
        {actions && <div className={styles.actions}>{actions}</div>}
      </div>
    </div>
  );
}
