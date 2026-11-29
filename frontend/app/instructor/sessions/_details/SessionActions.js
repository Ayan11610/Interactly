// File: frontend/app/instructor/sessions/_details/SessionActions.js
// Purpose: The buttons at the top of Session Details. They follow the session's status:
//          scheduled -> Edit details, Start session; live -> Pause, End session;
//          paused -> Resume, End session; ended -> none. A running session also gets
//          "Open live control" (LC-01).
// Source: docs/design/screens/SM-08.html (header buttons)
// Screens: SM-04, SM-08, POP-06, POP-07, POP-08
// Diagram: state machine (Session Ready -> Live Session <-> Paused -> Session Ended)

"use client";

import { useState } from "react";
import Button from "@/components/ui/Button/Button";
import { useAuth } from "@/hooks/useAuth";
import { changeSessionStatus } from "@/services/sessionService";
import SessionStatusDialog from "@/components/session/SessionStatusDialog/SessionStatusDialog";

// session is the loaded session; onChanged(updated, action) runs after a status change;
// onError(message) shows a failed Resume on the page
export default function SessionActions({ session, onChanged, onError }) {
  const { session: login } = useAuth();
  const [dialog, setDialog] = useState("");
  const [busy, setBusy] = useState(false);
  const status = session.status;

  // Resume needs no pop-up (POP-08 only asks before pausing)
  async function handleResume() {
    setBusy(true);
    try {
      const updated = await changeSessionStatus(login.access_token, session.id, "resume");
      onChanged(updated, "resume");
    } catch (err) {
      onError(err.message);
    }
    setBusy(false);
  }

  // Closes the pop-up and tells the page
  function handleDone(updated) {
    const action = dialog;
    setDialog("");
    onChanged(updated, action);
  }

  const live = status === "live" || status === "paused";

  return (
    <>
      {status === "scheduled" && (
        <Button icon="edit" size="md" href={"/instructor/sessions/" + session.id + "/edit"}>
          Edit details
        </Button>
      )}
      {status === "scheduled" && (
        <Button icon="play" size="md" variant="primary" onClick={() => setDialog("start")}>
          Start session
        </Button>
      )}
      {status === "live" && (
        <Button icon="pause" size="md" onClick={() => setDialog("pause")}>
          Pause
        </Button>
      )}
      {status === "paused" && (
        <Button icon="play" size="md" variant="primary" onClick={handleResume} disabled={busy}>
          Resume
        </Button>
      )}
      {live && (
        <Button icon="stop" size="md" variant="danger" onClick={() => setDialog("end")}>
          End session
        </Button>
      )}
      {live && (
        <Button icon="live" size="md" href={"/instructor/live-control/" + session.id}>
          Open live control
        </Button>
      )}
      {dialog && <SessionStatusDialog action={dialog} session={session} onDone={handleDone} onClose={() => setDialog("")} />}
    </>
  );
}
