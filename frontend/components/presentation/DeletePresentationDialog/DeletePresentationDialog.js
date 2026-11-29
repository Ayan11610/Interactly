// File: frontend/components/presentation/DeletePresentationDialog/DeletePresentationDialog.js
// Purpose: The "Delete "Stacks and queues"?" pop-up. Deleting removes the presentation,
//          its slides and its PDF. Its activities stay in the activity bank, so the text says
//          that instead of the design's "removes 5 activities".
// Source: docs/design/screens/IS-22.html
// Screens: IS-22 Presentation Deletion Confirmation

"use client";

import { useState } from "react";
import Dialog from "@/components/ui/Dialog/Dialog";
import Button from "@/components/ui/Button/Button";
import Alert from "@/components/ui/Alert/Alert";
import { useAuth } from "@/hooks/useAuth";
import { deletePresentation } from "@/services/presentationService";

// Builds the line under the title, e.g. "This removes 12 slides. Its 5 activities stay ..."
function buildText(presentation) {
  let text = "This removes " + presentation.slideCount + " slides.";
  if (presentation.slideCount === 1) {
    text = "This removes 1 slide.";
  }
  if (presentation.activityCount > 0) {
    text = text + " Its activities stay in your activity bank.";
  }
  return text + " Past session reports stay.";
}

// presentation is the one to delete; onDeleted runs after it is gone; onClose hides the dialog
export default function DeletePresentationDialog({ presentation, onDeleted, onClose }) {
  const { session } = useAuth();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Deletes the presentation, then tells the page
  async function handleDelete() {
    setBusy(true);
    setError("");
    try {
      await deletePresentation(session.access_token, presentation.id);
      onDeleted(presentation);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <Dialog
      title={"Delete “" + presentation.title + "”?"}
      text={buildText(presentation)}
      icon="trash"
      onClose={onClose}
      actions={
        <>
          <Button size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="danger" size="md" onClick={handleDelete} disabled={busy}>
            {busy ? "Deleting…" : "Delete presentation"}
          </Button>
        </>
      }
    >
      {error && <Alert tone="error" title="Couldn't delete the presentation">{error}</Alert>}
    </Dialog>
  );
}
