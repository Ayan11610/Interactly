// File: frontend/components/session/RemoveParticipantDialog/RemoveParticipantDialog.js
// Purpose: The "Remove Usman Farooq?" pop-up with the "Block rejoining" box. Blocked people
//          cannot rejoin with this code; without the box they may join again.
// Source: docs/design/screens/POP-09.html
// Screens: POP-09 Remove Participant Confirmation

"use client";

import { useState } from "react";
import Dialog from "@/components/ui/Dialog/Dialog";
import Button from "@/components/ui/Button/Button";
import Checkbox from "@/components/ui/Checkbox/Checkbox";
import Alert from "@/components/ui/Alert/Alert";
import { useAuth } from "@/hooks/useAuth";
import { removeParticipant } from "@/services/participantService";

// sessionId and participant say who to remove; onRemoved(updated) runs after it worked
export default function RemoveParticipantDialog({ sessionId, participant, onRemoved, onClose }) {
  const { session } = useAuth();
  const [block, setBlock] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Removes the person and tells the page
  async function handleRemove() {
    setBusy(true);
    setError("");
    try {
      const updated = await removeParticipant(session.access_token, sessionId, participant.id, block);
      onRemoved(updated);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  let text = "They will leave the session. They can join again with the code.";
  if (block) {
    text = "They will leave the session and cannot rejoin with this code.";
  }

  return (
    <Dialog
      title={"Remove " + participant.displayName + "?"}
      text={text}
      icon="close"
      onClose={onClose}
      actions={
        <>
          <Button size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="danger" size="md" onClick={handleRemove} disabled={busy}>
            Remove participant
          </Button>
        </>
      }
    >
      {error && <Alert tone="error" title="Couldn't remove them">{error}</Alert>}
      <Checkbox label="Block rejoining" checked={block} onChange={(e) => setBlock(e.target.checked)} />
    </Dialog>
  );
}
