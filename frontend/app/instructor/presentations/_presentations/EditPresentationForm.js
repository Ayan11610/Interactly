// File: frontend/app/instructor/presentations/_presentations/EditPresentationForm.js
// Purpose: The Edit Presentation Details form: loads the presentation, lets the instructor
//          change the title and description, saves through PATCH /api/presentations/:id and
//          shows the ST-31 "Saved" toast.
// Source: docs/design/screens/IS-05.html
// Screens: IS-05 Edit Presentation Details, ST-31 (Saved toast), ERR-08 (failed to load), ERR-32 (save failed)

"use client";

import { useState } from "react";
import Button from "@/components/ui/Button/Button";
import InlineError from "@/components/feedback/InlineError/InlineError";
import Toast from "@/components/ui/Toast/Toast";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import ErrorState from "@/components/feedback/ErrorState/ErrorState";
import { useAuth } from "@/hooks/useAuth";
import { useApiData } from "@/hooks/useApiData";
import { fetchPresentation, updatePresentation } from "@/services/presentationService";
import PresentationFields from "./PresentationFields";
import styles from "@/styles/page.module.css";

// Shows the form for one presentation (the inner form appears once it has loaded)
export default function EditPresentationForm({ presentationId }) {
  const loader = (token) => fetchPresentation(token, presentationId);
  const { data, error, errorStatus, retry } = useApiData(loader, presentationId);

  if (error) {
    return <ErrorState title="This presentation didn't load" text={error} onRetry={retry} status={errorStatus} />;
  }
  if (!data) {
    return <Skeleton height={320} />;
  }
  return <LoadedForm presentation={data.presentation} />;
}

// The form itself, filled in with the loaded title and description
function LoadedForm({ presentation }) {
  const { session } = useAuth();
  const [values, setValues] = useState({
    title: presentation.title,
    description: presentation.description || "",
  });
  const [titleError, setTitleError] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState(false);

  // Saves one field as the user types
  function handleChange(field, text) {
    setValues({ ...values, [field]: text });
    if (field === "title") {
      setTitleError("");
    }
    setSaved(false);
  }

  // The form's submit: stops the page reload, then saves
  function handleSubmit(event) {
    event.preventDefault();
    save();
  }

  // Checks the title and saves both fields ("Save now" in the error box calls it too)
  async function save() {
    setError("");
    if (values.title.trim() === "") {
      setTitleError("Please enter a title.");
      return;
    }
    setTitleError("");
    setBusy(true);
    try {
      await updatePresentation(session.access_token, presentation.id, values);
      setSaved(true);
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }

  const editorHref = "/instructor/presentations/" + presentation.id;

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {error && <InlineError title="Couldn't save your last changes" text={error} actionLabel="Save now" onAction={save} busy={busy} />}
      <PresentationFields values={values} onChange={handleChange} titleError={titleError} />
      <div className={styles.buttons}>
        <Button href="/instructor/presentations/library" size="md">
          Cancel
        </Button>
        <Button type="submit" variant="primary" size="md" disabled={busy}>
          {busy ? "Saving…" : "Save details"}
        </Button>
      </div>
      {saved && (
        <Toast
          title="Saved"
          text="All changes are up to date"
          onClose={() => setSaved(false)}
          action={
            <Button href={editorHref} size="md">
              View
            </Button>
          }
        />
      )}
    </form>
  );
}
