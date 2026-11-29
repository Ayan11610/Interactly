// File: frontend/app/instructor/activity-bank/_activities/DeleteActivityDialog.js
// Purpose: The "Delete "Queue or stack?" quiz?" pop-up. Deleting removes the activity from
//          every presentation that uses it (its slides go too).
// Source: docs/design/screens/IS-23.html
// Screens: IS-23 Activity Deletion Confirmation

"use client";

import { useState } from "react";
import Dialog from "@/components/ui/Dialog/Dialog";
import Button from "@/components/ui/Button/Button";
import Alert from "@/components/ui/Alert/Alert";
import { useAuth } from "@/hooks/useAuth";
import { deleteActivity } from "@/services/activityService";
import { getActivityTypeLabel } from "@/utils/activityTypes";

// Builds the line under the title from how many presentations use the activity
function buildText(usedIn) {
  if (usedIn === 0) {
    return "It is not used in any presentation.";
  }
  if (usedIn === 1) {
    return "It is used in 1 presentation. It will be removed from it.";
  }
  if (usedIn === 2) {
    return "It is used in 2 presentations. It will be removed from both.";
  }
  return "It is used in " + usedIn + " presentations. It will be removed from all of them.";
}

// activity is the one to delete; onDeleted runs after it is gone; onClose hides the pop-up
export default function DeleteActivityDialog({ activity, onDeleted, onClose }) {
  const { session } = useAuth();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Deletes the activity, then tells the page
  async function handleDelete() {
    setBusy(true);
    setError("");
    try {
      await deleteActivity(session.access_token, activity.id);
      onDeleted(activity);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  const typeName = getActivityTypeLabel(activity.activityType).toLowerCase();

  return (
    <Dialog
      title={"Delete “" + activity.title + "” " + typeName + "?"}
      text={buildText(activity.usedIn)}
      icon="trash"
      onClose={onClose}
      actions={
        <>
          <Button size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="danger" size="md" onClick={handleDelete} disabled={busy}>
            {busy ? "Deleting…" : "Delete activity"}
          </Button>
        </>
      }
    >
      {error && <Alert tone="error" title="Couldn't delete the activity">{error}</Alert>}
    </Dialog>
  );
}
