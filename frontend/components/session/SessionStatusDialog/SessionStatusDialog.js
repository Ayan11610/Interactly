// File: frontend/components/session/SessionStatusDialog/SessionStatusDialog.js
// Purpose: The Start, Pause and End pop-ups. They differ only in their text, so one component
//          takes the action and picks the words from the designs. The designs' extra boxes
//          ("Open the projector screen", "Download report after ending") are left out: the
//          projector screen and reports are not in phase 1.
// Source: docs/design/screens/POP-06.html, POP-07.html, POP-08.html
// Screens: POP-06 Start Session, POP-07 End Session, POP-08 Pause Session

"use client";

import { useState } from "react";
import Dialog from "@/components/ui/Dialog/Dialog";
import Button from "@/components/ui/Button/Button";
import Alert from "@/components/ui/Alert/Alert";
import { useAuth } from "@/hooks/useAuth";
import { changeSessionStatus } from "@/services/sessionService";
import { formatJoinCode } from "@/utils/sessionFormat";

// Returns { title, text, button, icon, variant } for the action
function wordsFor(action, session) {
  if (action === "start") {
    const text = "Students can join with code " + formatJoinCode(session.sessionCode) + ".";
    return { title: "Start the session now?", text: text, button: "Start session", icon: "play", variant: "primary" };
  }
  if (action === "pause") {
    const text = "Timers stop and students see a paused screen.";
    return { title: "Pause the session?", text: text, button: "Pause session", icon: "pause", variant: "primary" };
  }
  let people = session.connectedCount + " people are connected.";
  if (session.connectedCount === 1) {
    people = "1 person is connected.";
  }
  const text = people + " They will see the session recap.";
  return { title: "End this session?", text: text, button: "End session", icon: "stop", variant: "danger" };
}

// action is "start", "pause" or "end"; onDone(updatedSession) runs after it worked
export default function SessionStatusDialog({ action, session, onDone, onClose }) {
  const { session: login } = useAuth();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const words = wordsFor(action, session);

  // Sends the action and hands the updated session to the page
  async function handleConfirm() {
    setBusy(true);
    setError("");
    try {
      const updated = await changeSessionStatus(login.access_token, session.id, action);
      onDone(updated);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <Dialog
      title={words.title}
      text={words.text}
      icon={words.icon}
      onClose={onClose}
      actions={
        <>
          <Button size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button variant={words.variant} size="md" onClick={handleConfirm} disabled={busy}>
            {words.button}
          </Button>
        </>
      }
    >
      {error && <Alert tone="error" title="That didn't work">{error}</Alert>}
    </Dialog>
  );
}
