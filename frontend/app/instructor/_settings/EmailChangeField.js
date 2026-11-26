// File: frontend/app/instructor/_settings/EmailChangeField.js
// Purpose: The Email field of Account Settings. When the user types a new address,
//          "Send code" asks Supabase to email a 6-digit code to it (and, with "Secure email
//          change" on, a second code to the current address). Once the codes are entered
//          the login email changes and the profile is updated to match.
// Source: docs/design/screens/IAM-12.html (Email field)
// Screens: IAM-12 Account Settings
// Diagram: class diagram (User.updateProfile(name, email))

"use client";

import { useState } from "react";
import TextField from "@/components/TextField/TextField";
import Button from "@/components/Button/Button";
import Alert from "@/components/Alert/Alert";
import { useAuth } from "@/hooks/useAuth";
import { requestEmailChange, verifyEmailChange } from "@/services/accountService";
import { updateMyProfile } from "@/services/profileService";
import styles from "./Settings.module.css";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// onChanged(newEmail) is called after the email has been changed
export default function EmailChangeField({ onChanged }) {
  const { profile, setProfile } = useAuth();
  const currentEmail = profile.email || "";
  const [email, setEmail] = useState(currentEmail);
  const [code, setCode] = useState("");
  const [codeStep, setCodeStep] = useState(""); // "", "new" or "current": whose code we wait for
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const newEmail = email.trim().toLowerCase();
  const isChanged = newEmail !== currentEmail.toLowerCase();
  let codeAddress = newEmail;
  if (codeStep === "current") {
    codeAddress = currentEmail;
  }

  // Checks the address and asks Supabase to send the code(s)
  async function handleSendCode() {
    if (!emailPattern.test(newEmail)) {
      setError("That doesn't look like an email address.");
      return;
    }
    setBusy(true);
    const result = await requestEmailChange(newEmail);
    setError(result.error);
    if (!result.error) {
      setCodeStep("new");
    }
    setBusy(false);
  }

  // Checks the code. Asks for the second code if Supabase still waits for it;
  // otherwise copies the new email into the profile.
  async function handleConfirm() {
    setBusy(true);
    const result = await verifyEmailChange(codeAddress, code.trim());
    setCode("");
    if (result.error || !result.done) {
      setError(result.error);
      if (!result.error) {
        setCodeStep("current");
      }
      setBusy(false);
      return;
    }
    try {
      const updated = await updateMyProfile(result.accessToken, {});
      setProfile(updated);
      setEmail(updated.email);
      setCodeStep("");
      setError("");
      onChanged(updated.email);
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }

  // Goes back to the saved email
  function handleCancel() {
    setEmail(currentEmail);
    setCode("");
    setCodeStep("");
    setError("");
  }

  let codeMessage = "We sent a 6-digit code to " + newEmail + ".";
  if (codeStep === "current") {
    codeMessage = "One more step: enter the code we sent to your current address, " + currentEmail + ".";
  }

  return (
    <>
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        value={email}
        disabled={codeStep !== ""}
        onChange={(e) => setEmail(e.target.value)}
      />
      {error && <Alert tone="error" title="Couldn't change your email">{error}</Alert>}
      {codeStep !== "" && (
        <>
          <Alert tone="info" title="Check your inbox">
            {codeMessage} Your email changes once the code is entered.
          </Alert>
          <TextField
            label="6-digit code"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
        </>
      )}
      {isChanged && (
        <div className={styles.buttons}>
          <Button size="md" onClick={handleCancel} disabled={busy}>
            Cancel
          </Button>
          {codeStep !== "" ? (
            <Button variant="primary" size="md" onClick={handleConfirm} disabled={busy || code.trim().length !== 6}>
              {busy ? "Checking…" : "Confirm email"}
            </Button>
          ) : (
            <Button variant="primary" size="md" onClick={handleSendCode} disabled={busy}>
              {busy ? "Sending…" : "Send code"}
            </Button>
          )}
        </div>
      )}
    </>
  );
}
