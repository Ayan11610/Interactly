// File: frontend/app/instructor/sessions/_sessions/CreateSessionForm.js
// Purpose: Create Session: loads the instructor's presentations for the picker, starts the
//          form at today and the next full hour, saves the session and opens Upcoming sessions
//          with the ST-34 "Session created" toast.
// Source: docs/design/screens/SM-02.html, ST-34.html
// Screens: SM-02 Create Session, ST-34 (shown on SM-06)
// Diagram: sequence 5.5.8 (createSession() -> generateJoinCode() -> configureAccess(mode))

"use client";

import { useRouter } from "next/navigation";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import ErrorState from "@/components/feedback/ErrorState/ErrorState";
import { useAuth } from "@/hooks/useAuth";
import { useApiData } from "@/hooks/useApiData";
import { fetchPresentations } from "@/services/presentationService";
import { createSession } from "@/services/sessionService";
import { toDateAndTime } from "@/utils/sessionFormat";
import SessionForm from "./SessionForm";

// Returns the next full hour from now, e.g. 10:20 -> 11:00
function nextFullHour() {
  const date = new Date();
  date.setHours(date.getHours() + 1, 0, 0, 0);
  return date;
}

// Shows the form once the presentations have loaded
export default function CreateSessionForm() {
  const router = useRouter();
  const { session } = useAuth();
  const { data: presentations, error, errorStatus, retry } = useApiData(fetchPresentations, "create-session");

  if (error) {
    return <ErrorState text={error} onRetry={retry} status={errorStatus} />;
  }
  if (!presentations) {
    return <Skeleton height={420} />;
  }

  // Saves the session, then opens the upcoming list with the toast
  async function handleSave(fields) {
    const created = await createSession(session.access_token, fields);
    router.push("/instructor/sessions/upcoming?created=" + created.id);
  }

  const start = toDateAndTime(nextFullHour());
  let presentationId = "";
  if (presentations.length > 0) {
    presentationId = String(presentations[0].id);
  }
  const initial = { presentationId: presentationId, date: start.date, time: start.time, askNames: true, waitingRoom: false };

  return (
    <SessionForm
      presentations={presentations}
      initial={initial}
      submitLabel="Create session"
      busyLabel="Creating…"
      cancelHref="/instructor/sessions"
      onSave={handleSave}
    />
  );
}
