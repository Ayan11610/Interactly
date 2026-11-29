// File: frontend/components/feedback/ErrorPage/ServerDownPage.js
// Purpose: Full page shown when the account could not be loaded because our server did not
//          answer: "You're offline" when the browser has no internet, otherwise "We can't
//          reach our servers". "Retry now" reloads the page.
// Source: docs/design/screens/ERR-21.html, ERR-29.html
// Screens: ERR-21 No Internet Connection, ERR-29 Server Connection Failed

"use client";

import ErrorPage from "@/components/feedback/ErrorPage/ErrorPage";
import Button from "@/components/ui/Button/Button";
import { errorScreenFor } from "@/utils/errorScreens";

// Shows ERR-21 or ERR-29
export default function ServerDownPage() {
  const screen = errorScreenFor(0);
  return (
    <ErrorPage screenId={screen.screenId} drawing={screen.drawing} title={screen.title} text={screen.text} handNote="we will keep trying">
      <Button variant="primary" size="lg" onClick={() => window.location.reload()}>
        Retry now
      </Button>
    </ErrorPage>
  );
}
