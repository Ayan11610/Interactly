// File: frontend/app/instructor/sessions/_sessions/CreateSessionButton.js
// Purpose: The yellow "Create session" button in the session page headers.
// Source: docs/design/screens/SM-01.html, SM-05.html
// Screens: SM-01, SM-05, SM-06, SM-07

import Button from "@/components/ui/Button/Button";

// Opens the Create Session page (SM-02)
export default function CreateSessionButton() {
  return (
    <Button href="/instructor/sessions/new" variant="primary" size="md" icon="plus">
      Create session
    </Button>
  );
}
