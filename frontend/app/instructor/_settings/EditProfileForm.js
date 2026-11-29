// File: frontend/app/instructor/_settings/EditProfileForm.js
// Purpose: The Edit Profile form: display name and title. Saves through
//          PATCH /api/profiles/me, then shows the "Profile saved" toast with a View button.
//          Photo, Department and Short bio from the design are left out (owner decision, step 5).
// Source: docs/design/screens/IAM-11.html, ST-29.html
// Screens: IAM-11 Edit Profile, ST-29 (Profile saved toast)

"use client";

import { useState } from "react";
import Card from "@/components/ui/Card/Card";
import Avatar from "@/components/ui/Avatar/Avatar";
import TextField from "@/components/ui/TextField/TextField";
import Button from "@/components/ui/Button/Button";
import Alert from "@/components/ui/Alert/Alert";
import Toast from "@/components/ui/Toast/Toast";
import { useAuth } from "@/hooks/useAuth";
import { updateMyProfile } from "@/services/profileService";
import { getInitials } from "@/utils/userDisplay";
import settings from "./Settings.module.css";
import styles from "./Profile.module.css";

// Shows the form filled in with the current profile
export default function EditProfileForm() {
  const { session, profile, setProfile } = useAuth();
  const [name, setName] = useState(profile.name || "");
  const [designation, setDesignation] = useState(profile.designation || "");
  const [nameError, setNameError] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);

  // Checks the name, saves both fields and shows the toast
  async function handleSubmit(event) {
    event.preventDefault();
    setSaved(false);
    setError("");
    if (name.trim() === "") {
      setNameError("Please enter your name.");
      return;
    }
    setNameError("");
    setBusy(true);
    try {
      const updated = await updateMyProfile(session.access_token, { name: name, designation: designation });
      setProfile(updated);
      setSaved(true);
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }

  return (
    <Card>
      <form className={settings.stack} onSubmit={handleSubmit} noValidate>
        <div className={styles.avatarRow}>
          <Avatar initials={getInitials(name)} size={72} decorative />
        </div>
        {error && <Alert tone="error" title="Couldn't save your profile">{error}</Alert>}
        <TextField
          label="Display name"
          autoComplete="name"
          maxLength={100}
          value={name}
          error={nameError}
          onChange={(e) => setName(e.target.value)}
        />
        <TextField
          label="Title"
          placeholder="e.g. Assistant Professor"
          autoComplete="organization-title"
          maxLength={100}
          value={designation}
          onChange={(e) => setDesignation(e.target.value)}
        />
        <div className={settings.buttons}>
          <Button href="/instructor/profile" size="md">
            Cancel
          </Button>
          <Button type="submit" variant="primary" size="md" disabled={busy}>
            {busy ? "Saving…" : "Save profile"}
          </Button>
        </div>
      </form>
      {saved && (
        <Toast
          title="Profile saved"
          onClose={() => setSaved(false)}
          action={
            <Button href="/instructor/profile" size="md">
              View
            </Button>
          }
        />
      )}
    </Card>
  );
}
