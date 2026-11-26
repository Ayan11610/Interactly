// File: frontend/components/Avatar/Avatar.js
// Purpose: The design-system avatar: a small peach square with the user's initials.
// Source: docs/design/system/components.d.ts (Avatar), components.css (.ix-avatar)
// Screens: GEN-01 and every instructor page (SideNav and TopBar)

import styles from "./Avatar.module.css";

// Shows the initials. decorative hides it from screen readers (when the name is shown next to it).
// size is 40 in the TopBar and 34 in the SideNav, as in the design.
export default function Avatar({ initials, name, size = 40, decorative = false }) {
  let ariaProps = { role: "img", "aria-label": name };
  if (decorative) {
    ariaProps = { "aria-hidden": "true" };
  }

  let sizeClass = styles.large;
  if (size <= 34) {
    sizeClass = styles.small;
  }

  return (
    <span className={styles.avatar + " " + sizeClass} style={{ width: size, height: size }} {...ariaProps}>
      {initials}
    </span>
  );
}
