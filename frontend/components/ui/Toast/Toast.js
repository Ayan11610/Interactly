// File: frontend/components/ui/Toast/Toast.js
// Purpose: The design-system toast: a small box in the bottom-right corner that confirms
//          something worked (e.g. "Profile saved"), with an optional action and a dismiss button.
//          Every success toast in the app uses this one component and only changes its text.
// Source: docs/design/system/components.d.ts (ToastProps), components.css (.ix-toast)
// Screens: ST-29 (Profile saved) and later success toasts

"use client";

import Icon from "@/components/ui/Icon/Icon";
import styles from "./Toast.module.css";

// title is the message; text is an optional second line; action is e.g. a "View" button
export default function Toast({ title, text, icon = "check", action, onClose }) {
  return (
    <div className={styles.corner}>
      <div role="status" className={styles.toast}>
        <Icon name={icon} size={24} />
        <span className={styles.body}>
          <span className={styles.title}>{title}</span>
          {text && <span className={styles.text}>{text}</span>}
        </span>
        {action}
        {onClose && (
          <button type="button" className={styles.dismiss} aria-label="Dismiss" onClick={onClose}>
            <Icon name="close" size={18} />
          </button>
        )}
      </div>
    </div>
  );
}
