// File: frontend/app/instructor/_settings/DeleteAccountDialog.js
// Purpose: The "Delete your account?" pop-up. The user must type DELETE; then
//          DELETE /api/profiles/me removes the account and profile, the login is
//          forgotten on this device and the landing page opens.
//          The text does not list presentations or reports, as those are not built yet.
// Source: docs/design/screens/POP-02.html
// Screens: POP-02 Delete account

"use client";

import { useState } from "react";
import Dialog from "@/components/ui/Dialog/Dialog";
import Button from "@/components/ui/Button/Button";
import TextField from "@/components/ui/TextField/TextField";
import Alert from "@/components/ui/Alert/Alert";
import { useAuth } from "@/hooks/useAuth";
import { deleteMyAccount } from "@/services/profileService";
import { forgetLogin } from "@/services/accountService";

// onClose hides the dialog (Cancel, Escape or the close button)
export default function DeleteAccountDialog({ onClose }) {
  const { session } = useAuth();
  const [typed, setTyped] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Deletes the account, then leaves the app
  async function handleDelete() {
    setBusy(true);
    try {
      await deleteMyAccount(session.access_token);
      await forgetLogin();
      window.location.assign("/");
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <Dialog
      title="Delete your account?"
      text="This deletes your account and your profile. This cannot be undone."
      icon="trash"
      onClose={onClose}
      actions={
        <>
          <Button size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="danger" size="md" onClick={handleDelete} disabled={busy || typed !== "DELETE"}>
            {busy ? "Deleting…" : "Delete account"}
          </Button>
        </>
      }
    >
      {error && <Alert tone="error" title="Couldn't delete your account">{error}</Alert>}
      <TextField
        label="Type DELETE to confirm"
        autoComplete="off"
        value={typed}
        onChange={(e) => setTyped(e.target.value)}
        autoFocus
      />
    </Dialog>
  );
}
