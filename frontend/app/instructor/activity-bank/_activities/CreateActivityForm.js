// File: frontend/app/instructor/activity-bank/_activities/CreateActivityForm.js
// Purpose: The Create Activity form: pick a type, name it and add tags (comma separated,
//          saved as conceptTags). It saves the activity and opens the bank with the ST-32
//          toast. The design's "Continue to editor" opens the activity editor (IS-13), which
//          comes in step 8, so the button says "Create activity" until then.
// Source: docs/design/screens/IS-12.html
// Screens: IS-12 Create Activity, ST-32 (shown on the bank page)
// Diagram: sequence 5.5.7 (createActivity(configuration, conceptTags) -> <<Activity Created>>)

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Card from "@/components/Card/Card";
import TextField from "@/components/TextField/TextField";
import Button from "@/components/Button/Button";
import Alert from "@/components/Alert/Alert";
import { useAuth } from "@/hooks/useAuth";
import { createActivity } from "@/services/activityService";
import TypePicker from "./TypePicker";
import shared from "../../presentations/_presentations/Presentations.module.css";

// Turns "data structures, queues" into ["data structures", "queues"]
function splitTags(text) {
  const tags = [];
  for (const part of text.split(",")) {
    if (part.trim() !== "") {
      tags.push(part.trim());
    }
  }
  return tags;
}

// Shows the two cards and the Cancel / Create activity buttons
export default function CreateActivityForm() {
  const router = useRouter();
  const { session } = useAuth();
  const [activityType, setActivityType] = useState("quiz");
  const [title, setTitle] = useState("");
  const [tags, setTags] = useState("");
  const [titleError, setTitleError] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Keeps the typed name and hides the "Please name" message
  function handleTitle(event) {
    setTitle(event.target.value);
    setTitleError("");
  }

  // Checks the name, saves the activity and opens the bank
  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if (title.trim() === "") {
      setTitleError("Please name the activity.");
      return;
    }
    setTitleError("");
    setBusy(true);
    try {
      const fields = { title: title, activityType: activityType, conceptTags: splitTags(tags) };
      const created = await createActivity(session.access_token, fields);
      router.push("/instructor/activity-bank?created=" + created.id);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <form className={shared.form} onSubmit={handleSubmit} noValidate>
      {error && <Alert tone="error" title="Couldn't create the activity">{error}</Alert>}
      <TypePicker value={activityType} onChange={setActivityType} />
      <Card>
        <h3 className={shared.panelTitle}>Name it</h3>
        <div className={shared.fields}>
          <TextField label="Activity name" maxLength={120} value={title} error={titleError} onChange={handleTitle} />
          <TextField
            label="Tags"
            hint="Separate tags with commas, e.g. data structures, queues"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />
        </div>
      </Card>
      <div className={shared.buttons}>
        <Button href="/instructor/activity-bank" size="md">
          Cancel
        </Button>
        <Button type="submit" variant="primary" size="md" disabled={busy}>
          {busy ? "Creating…" : "Create activity"}
        </Button>
      </div>
    </form>
  );
}
