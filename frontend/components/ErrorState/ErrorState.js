// File: frontend/components/ErrorState/ErrorState.js
// Purpose: The one shared "this didn't load" message inside a page: the monitor drawing,
//          a title, a line of text, a Reload button and a link back to the dashboard.
//          Pages only change the text.
// Source: docs/design/screens/ERR-08.html (Page Load Failed)
// Screens: ERR-08, and GEN-01 when the dashboard numbers fail to load

"use client";

import { MonitorDoodle } from "@/components/Doodles/Doodles";
import Button from "@/components/Button/Button";
import styles from "./ErrorState.module.css";

// onRetry runs when Reload is pressed; without it the whole page is reloaded
export default function ErrorState({
  title = "This page didn't load",
  text = "Part of it failed to arrive.",
  onRetry,
  homeHref = "/instructor",
}) {
  // Tries again: either the page's own retry, or a full reload
  function handleRetry() {
    if (onRetry) {
      onRetry();
    } else {
      window.location.reload();
    }
  }

  return (
    <div className={styles.box} role="alert">
      <MonitorDoodle size={190} />
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.text}>{text}</p>
      <div className={styles.actions}>
        <Button variant="primary" size="lg" onClick={handleRetry}>
          Reload page
        </Button>
        <Button href={homeHref} size="lg">
          Go to dashboard
        </Button>
      </div>
    </div>
  );
}
