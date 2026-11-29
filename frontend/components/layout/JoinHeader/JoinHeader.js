// File: frontend/components/layout/JoinHeader/JoinHeader.js
// Purpose: The top of the participant join screens: the Interactly logo on the left.
// Source: docs/design/screens/SM-13.html, SM-25.html (header)
// Screens: SM-13, SM-17, SM-19, SM-21 to SM-25

import Logo from "@/components/ui/Logo/Logo";
import styles from "./JoinHeader.module.css";

export default function JoinHeader() {
  return (
    <header className={styles.header}>
      <Logo size={26} />
    </header>
  );
}
