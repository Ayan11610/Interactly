// File: frontend/components/feedback/ConnectionBanner/ConnectionBanner.js
// Purpose: The lemon banner across the top of the page while the connection is lost: a Wi-Fi
//          sign, the message, a spinning spiral and "Retry now". Pages decide when to show it
//          and can change the words (e.g. "Live updates are paused" when only Socket.IO is down).
// Source: docs/design/screens/ERR-22.html (banner across the top of every page), ERR-30
// Screens: ERR-22 Connection Lost, ERR-30 Real-Time Service Unavailable

"use client";

import Button from "@/components/ui/Button/Button";
import styles from "./ConnectionBanner.module.css";

// onRetry runs when "Retry now" is pressed
export default function ConnectionBanner({ text = "Connection lost. Trying to reconnect, your work is saved.", onRetry }) {
  return (
    <div className={styles.banner} role="status">
      <svg width="20" height="20" viewBox="0 0 24 24" className={styles.icon} aria-hidden="true">
        <path className={styles.line} d="M3 9 C8 4 16 4 21 9 M6 12.5 C9.5 9 14.5 9 18 12.5 M9 16 C10.8 14.5 13.2 14.5 15 16 M12 19 V19.1" />
      </svg>
      <span className={styles.text}>{text}</span>
      <svg width="20" height="20" viewBox="0 0 40 40" className={styles.spinner} aria-hidden="true">
        <path className={styles.line} d="M20 20 m0 -3 a3 3 0 1 1 -3 4 a7 7 0 1 1 10 -7 a12 12 0 1 1 -17 11 a16 16 0 1 1 23 -16" />
      </svg>
      <Button size="sm" onClick={onRetry}>
        Retry now
      </Button>
    </div>
  );
}
