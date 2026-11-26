// File: frontend/app/instructor/[section]/TemporaryLogOut.js
// Purpose: TEMPORARY Log out button on the Settings page until step 5 builds the real
//          Settings screen (IAM-12) with its Log out dialog (POP-01). Delete it then.
// Screens: stands in for IAM-12 / POP-01 (Log out)

"use client";

import Button from "@/components/Button/Button";
import { logOut } from "@/services/authService";

// Shows the Log out button
export default function TemporaryLogOut() {
  // Logs out, then loads the landing page fresh. A full page load (not router.push) is used
  // so the protected page cannot send the user to the login page first.
  async function handleLogOut() {
    await logOut();
    window.location.assign("/");
  }

  return (
    <Button size="md" icon="log-out" onClick={handleLogOut}>
      Log out
    </Button>
  );
}
