// File: frontend/app/error.js
// Purpose: Shown by Next.js when a page crashes while drawing (a bug, not a failed request).
//          Reload tries the page again. The design's "Report the problem" link is left out:
//          there is no help desk in this phase, so a second button leads home instead.
// Source: docs/design/screens/ERR-06.html
// Screens: ERR-06 Unexpected Error

"use client";

import ErrorPage from "@/components/feedback/ErrorPage/ErrorPage";
import HomeButton from "@/components/feedback/ErrorPage/HomeButton";
import Button from "@/components/ui/Button/Button";

// reset is given by Next.js and draws the page again
export default function PageError({ reset }) {
  return (
    <ErrorPage
      screenId="ERR-06"
      drawing="plug"
      title="Something unexpected happened"
      text="Reload the page. If it happens again, tell us what you were doing."
    >
      <Button variant="primary" size="lg" onClick={() => reset()}>
        Reload
      </Button>
      <HomeButton variant="secondary" />
    </ErrorPage>
  );
}
