// File: frontend/components/layout/JoinHeader/JoinHeader.js
// Purpose: The top of the participant join screens: the Interactly logo on the left and the
//          small screen code on the right (as in the designs).
// Source: docs/design/screens/SM-13.html, SM-25.html (header)
// Screens: SM-13, SM-17, SM-19, SM-21 to SM-25

import Logo from "@/components/ui/Logo/Logo";
import styles from "./JoinHeader.module.css";

// screenId is shown on the right, e.g. "SM-25" (optional)
export default function JoinHeader({ screenId }) {
  return (
    <header className={styles.header}>
      <Logo size={26} />
      {screenId && <span className={styles.screenId}>{screenId}</span>}
    </header>
  );
}
