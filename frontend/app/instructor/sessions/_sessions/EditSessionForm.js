// File: frontend/app/instructor/sessions/_sessions/EditSessionForm.js
// Purpose: Edit Session Details: loads the session and the presentations, fills the form in
//          and saves through PATCH /api/sessions/:id, then shows the ST-31 "Saved" toast.
//          Sessions that have started cannot be edited, so those show a short message instead.
// Source: docs/design/screens/SM-03.html, ST-31.html
// Screens: SM-03 Edit Session Details, ST-31 (Saved toast), ERR-08

"use client";

import { useState } from "react";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import ErrorState from "@/components/feedback/ErrorState/ErrorState";
import Alert from "@/components/ui/Alert/Alert";
import Toast from "@/components/ui/Toast/Toast";
import { useAuth } from "@/hooks/useAuth";
import { useApiData } from "@/hooks/useApiData";
import { fetchPresentations } from "@/services/presentationService";
import { fetchSession, updateSession } from "@/services/sessionService";
import { toDateAndTime } from "@/utils/sessionFormat";
import SessionForm from "./SessionForm";

// Loads the session and the presentation list together
async function loadBoth(token, sessionId) {
  const loadedSession = await fetchSession(token, sessionId);
  const presentations = await fetchPresentations(token);
  return { session: loadedSession, presentations: presentations };
}

// sessionId comes from the URL
export default function EditSessionForm({ sessionId }) {
  const { session } = useAuth();
  const { data, error, errorStatus, retry } = useApiData((token) => loadBoth(token, sessionId), sessionId);
  const [saved, setSaved] = useState(false);

  if (error) {
    return <ErrorState title="This session didn't load" text={error} onRetry={retry} status={errorStatus} />;
  }
  if (!data) {
    return <Skeleton height={420} />;
  }
  if (data.session.status !== "scheduled") {
    return <Alert tone="info" title="This session has already started">Only sessions that have not started can be edited.</Alert>;
  }

  // Saves the changes and shows the toast
  async function handleSave(fields) {
    setSaved(false);
    await updateSession(session.access_token, sessionId, fields);
    setSaved(true);
  }

  // A session whose presentation was deleted has no presentation picked
  let presentationId = "";
  if (data.session.presentationId) {
    presentationId = String(data.session.presentationId);
  }
  const start = toDateAndTime(data.session.startTime);
  const initial = {
    presentationId: presentationId,
    date: start.date,
    time: start.time,
    askNames: data.session.accessMode === "code_names",
    waitingRoom: data.session.requiresApproval,
  };

  return (
    <>
      <SessionForm
        presentations={data.presentations}
        initial={initial}
        sessionCode={data.session.sessionCode}
        submitLabel="Save changes"
        busyLabel="Saving…"
        cancelHref="/instructor/sessions/upcoming"
        onSave={handleSave}
      />
      {saved && <Toast title="Saved" text="All changes are up to date" onClose={() => setSaved(false)} />}
    </>
  );
}
