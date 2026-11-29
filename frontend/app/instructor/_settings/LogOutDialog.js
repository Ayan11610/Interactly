// File: frontend/app/instructor/_settings/LogOutDialog.js
// Purpose: The "Log out of Interactly?" pop-up. Log out ends the login and opens the
//          landing page with a full page load, so the protected page cannot send the
//          user to the login page first.
// Source: docs/design/screens/POP-01.html
// Screens: POP-01 Log out
// Diagram: class diagram (User.logout()), state machine (LogOut -> End)

"use client";

import { useState } from "react";
import Dialog from "@/components/ui/Dialog/Dialog";
import Button from "@/components/ui/Button/Button";
import { logOut } from "@/services/authService";

// onClose hides the dialog (Cancel, Escape or the close button)
export default function LogOutDialog({ onClose }) {
  const [busy, setBusy] = useState(false);

  // Logs out and goes to the landing page
  async function handleLogOut() {
    setBusy(true);
    await logOut();
    window.location.assign("/");
  }

  return (
    <Dialog
      title="Log out of Interactly?"
      text="Any running session keeps going for participants."
      icon="log-out"
      iconTint="var(--bg-tint)"
      onClose={onClose}
      actions={
        <>
          <Button size="md" onClick={onClose} autoFocus>
            Cancel
          </Button>
          <Button variant="primary" size="md" onClick={handleLogOut} disabled={busy}>
            {busy ? "Logging out…" : "Log out"}
          </Button>
        </>
      }
    />
  );
}
