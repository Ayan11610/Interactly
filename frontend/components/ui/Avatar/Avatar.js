// File: frontend/components/ui/Avatar/Avatar.js
// Purpose: The design-system avatar: a small peach square with the user's initials.
// Source: docs/design/system/components.d.ts (Avatar), components.css (.ix-avatar)
// Screens: GEN-01 and every instructor page (SideNav and TopBar), IAM-10, IAM-11

import styles from "./Avatar.module.css";

// Shows the initials. decorative hides it from screen readers (when the name is shown next to it).
// size is 40 in the TopBar, 34 in the SideNav, 88 on IAM-10 and 72 on IAM-11, as in the design.
export default function Avatar({ initials, name, size = 40, decorative = false }) {
  let ariaProps = { role: "img", "aria-label": name };
  if (decorative) {
    ariaProps = { "aria-hidden": "true" };
  }

  let sizeClass = styles.large;
  if (size <= 34) {
    sizeClass = styles.small;
  } else if (size >= 88) {
    sizeClass = styles.profile;
  } else if (size >= 72) {
    sizeClass = styles.edit;
  }

  return (
    <span className={styles.avatar + " " + sizeClass} style={{ width: size, height: size }} {...ariaProps}>
      {initials}
    </span>
  );
}
