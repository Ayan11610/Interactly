// File: frontend/components/feedback/ErrorState/ErrorState.js
// Purpose: The one shared "this didn't load" message inside a page: a drawing, a title, a line
//          of text, a Reload button and a link back to the dashboard. Pages only change the
//          text. When the page passes the failed request's status, the matching screen is
//          shown instead (offline, server unreachable, not found, no permission, 5xx).
// Source: docs/design/screens/ERR-08.html (Page Load Failed), ERR-03 to ERR-05, ERR-09,
//         ERR-10, ERR-21, ERR-29
// Screens: ERR-08, ERR-03, ERR-04, ERR-05, ERR-09, ERR-10, ERR-21, ERR-29

"use client";

import { MonitorDoodle } from "@/components/ui/Doodles/Doodles";
import ErrorDrawing from "@/components/feedback/ErrorDrawing/ErrorDrawing";
import Button from "@/components/ui/Button/Button";
import { errorScreenFor } from "@/utils/errorScreens";
import styles from "./ErrorState.module.css";

// onRetry runs when Reload is pressed; without it the whole page is reloaded.
// status (optional) is the failed request's HTTP status, 0 when the server wasn't reached.
export default function ErrorState({
  title = "This page didn't load",
  text = "Part of it failed to arrive.",
  onRetry,
  homeHref = "/instructor",
  status,
}) {
  const screen = status === undefined ? null : errorScreenFor(status);

  // Tries again: either the page's own retry, or a full reload
  function handleRetry() {
    if (onRetry) {
      onRetry();
    } else {
      window.location.reload();
    }
  }

  let homeLabel = "Go to dashboard";
  if (homeHref === "/join") {
    homeLabel = "Join a session";
  }

  return (
    <div className={styles.box} role="alert">
      {screen ? <ErrorDrawing name={screen.drawing} /> : <MonitorDoodle size={190} />}
      <h2 className={styles.title}>{screen ? screen.title : title}</h2>
      <p className={styles.text}>{screen ? screen.text : text}</p>
      <div className={styles.actions}>
        {(!screen || screen.canRetry) && (
          <Button variant="primary" size="lg" onClick={handleRetry}>
            Reload page
          </Button>
        )}
        <Button href={homeHref} variant={screen && !screen.canRetry ? "primary" : "secondary"} size="lg">
          {homeLabel}
        </Button>
      </div>
    </div>
  );
}
