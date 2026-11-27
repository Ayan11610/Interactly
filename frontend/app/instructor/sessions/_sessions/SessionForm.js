// File: frontend/app/instructor/sessions/_sessions/SessionForm.js
// Purpose: The session form shared by Create Session and Edit Session Details: the Basics
//          and Joining cards and the Cancel / submit buttons. The page decides what saving does.
// Source: docs/design/screens/SM-02.html, SM-03.html
// Screens: SM-02 Create Session, SM-03 Edit Session Details

"use client";

import { useState } from "react";
import Button from "@/components/Button/Button";
import Alert from "@/components/Alert/Alert";
import BasicsCard from "./BasicsCard";
import JoiningCard from "./JoiningCard";
import { checkSessionForm } from "./checkSessionForm";
import shared from "../../presentations/_presentations/Presentations.module.css";

// initial = { presentationId, date, time, askNames, waitingRoom }; onSave(fields) is async and
// throws an Error to show; busyLabel / submitLabel are the button texts
export default function SessionForm({ presentations, initial, sessionCode, submitLabel, busyLabel, cancelHref, onSave }) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Saves one field and hides its message
  function handleChange(field, value) {
    setValues({ ...values, [field]: value });
    setErrors({ ...errors, [field]: "" });
  }

  // Checks the form and hands the body to the page
  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    const checked = checkSessionForm(values);
    setErrors(checked.errors);
    if (!checked.fields) {
      return;
    }
    setBusy(true);
    try {
      await onSave(checked.fields);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <form className={shared.form} onSubmit={handleSubmit} noValidate>
      {error && <Alert tone="error" title="Couldn't save the session">{error}</Alert>}
      <BasicsCard presentations={presentations} values={values} onChange={handleChange} errors={errors} />
      <JoiningCard
        sessionCode={sessionCode}
        askNames={values.askNames}
        onAskNames={(on) => handleChange("askNames", on)}
        waitingRoom={values.waitingRoom}
        onWaitingRoom={(on) => handleChange("waitingRoom", on)}
      />
      <div className={shared.buttons}>
        <Button href={cancelHref} size="md">
          Cancel
        </Button>
        <Button type="submit" variant="primary" size="md" disabled={busy || presentations.length === 0}>
          {busy ? busyLabel : submitLabel}
        </Button>
      </div>
    </form>
  );
}
