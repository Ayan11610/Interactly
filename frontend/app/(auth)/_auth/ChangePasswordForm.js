// File: frontend/app/(auth)/_auth/ChangePasswordForm.js
// Purpose: Lets a logged-in user change their password. The current password is checked
//          first; the user stays logged in on this device afterwards.
//          Cancel and "Back to settings" go back to the Security page (IAM-17), as in the design.
// Screens: IAM-13 Change Password

"use client";

import { useState } from "react";
import Link from "next/link";
import TextField from "@/components/ui/TextField/TextField";
import Button from "@/components/ui/Button/Button";
import Alert from "@/components/ui/Alert/Alert";
import { useAuth } from "@/hooks/useAuth";
import { changePassword } from "@/services/accountService";
import { checkPassword, describeStrength } from "@/utils/passwordRules";
import AuthHeading from "./AuthHeading";
import StrengthMeter from "./StrengthMeter";
import styles from "./AuthForm.module.css";

const settingsPath = "/instructor/settings/security";

// Shows the three password boxes and the strength meter
export default function ChangePasswordForm() {
  const { profile } = useAuth();
  const [current, setCurrent] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);

  // Checks the boxes, then asks Supabase to change the password
  async function handleSubmit(event) {
    event.preventDefault();
    if (current === "") {
      setError("Please enter your current password.");
      return;
    }
    const problem = checkPassword(password);
    if (problem) {
      setError(problem);
      return;
    }
    if (password !== confirm) {
      setError("These don't match yet. Check the last few characters.");
      return;
    }
    setBusy(true);
    const result = await changePassword(profile.email, current, password);
    setError(result.error);
    if (!result.error) {
      setDone(true);
    }
    setBusy(false);
  }

  // Shown after the password was changed
  if (done) {
    return (
      <div className={styles.form}>
        <AuthHeading title="Change password" />
        <Alert tone="success" title="Password updated">
          Use your new password the next time you log in.
        </Alert>
        <Button href={settingsPath} variant="primary" size="lg" block>
          Back to settings
        </Button>
      </div>
    );
  }

  let hint = "At least 8 characters with a number";
  if (password) {
    hint = describeStrength(password);
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <AuthHeading title="Change password" text="You will stay logged in on this device." />
      {error && <Alert tone="error" title="Couldn't change it">{error}</Alert>}
      <TextField
        label="Current password"
        type="password"
        autoComplete="current-password"
        value={current}
        onChange={(e) => setCurrent(e.target.value)}
      />
      <TextField
        label="New password"
        type="password"
        autoComplete="new-password"
        hint={hint}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <TextField
        label="Confirm new password"
        type="password"
        autoComplete="new-password"
        value={confirm}
        onChange={(e) => setConfirm(e.target.value)}
      />
      <StrengthMeter password={password} />
      <Button type="submit" variant="primary" size="lg" block disabled={busy}>
        {busy ? "Updating…" : "Update password"}
      </Button>
      <div className={styles.links}>
        <Link href={settingsPath} className={styles.link}>
          Cancel
        </Link>
      </div>
    </form>
  );
}
