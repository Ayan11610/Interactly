// File: frontend/app/instructor/activity-bank/_editor/ActivityEditor.js
// Purpose: The activity editor page: header, save status with Preview, the question card and
//          the Settings and "Ready to run" cards. Every change is saved straight away (text
//          when its box is left). The designs show the presentation's slide list on the left;
//          here the editor opens from the activity bank, so that list is left out.
// Source: docs/design/screens/POL-01.html, POL-02.html, TF-01.html, TF-02.html, QZ-01.html, QZ-02.html
// Screens: POL-01, POL-02, TF-01, TF-02, QZ-01, QZ-02, ERR-35 (save failed)
// Diagram: sequence 5.5.7 (updateActivity() -> <<Activity Created>>)

"use client";

import { useState } from "react";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Card from "@/components/ui/Card/Card";
import Button from "@/components/ui/Button/Button";
import InlineError from "@/components/feedback/InlineError/InlineError";
import { useAuth } from "@/hooks/useAuth";
import { saveActivityContent } from "@/services/activityService";
import { contentFromActivity } from "@/utils/activityContent";
import SaveStatus from "@/components/presentation/SaveStatus/SaveStatus";
import BackLink from "@/components/ui/BackLink/BackLink";
import columns from "@/styles/columns.module.css";
import QuestionCard from "./QuestionCard";
import SettingsPanel from "./SettingsPanel";
import ReadyCard from "./ReadyCard";
import styles from "./ActivityEditor.module.css";

// The screen code and name per type, from the designs
const screens = {
  poll: { id: "POL-02", name: "Poll Options Editor" },
  true_false: { id: "TF-02", name: "Statement & Answer Configuration" },
  quiz: { id: "QZ-02", name: "Quiz Question Editor" },
};

// activity is the loaded activity
export default function ActivityEditor({ activity }) {
  const { session } = useAuth();
  const type = activity.activityType;
  const [content, setContent] = useState(() => contentFromActivity(activity));
  const [save, setSave] = useState({ status: "saved", savedAt: null, message: "" });

  // Shows a change on the page and sends the whole content to the backend
  async function handleSave(next) {
    setContent(next);
    setSave({ status: "saving", savedAt: save.savedAt, message: "" });
    try {
      await saveActivityContent(session.access_token, activity.id, next);
      setSave({ status: "saved", savedAt: Date.now(), message: "" });
    } catch (err) {
      setSave({ status: "error", savedAt: save.savedAt, message: err.message });
    }
  }

  const screen = screens[type];

  return (
    <>
      <PageHeader screenId={screen.id} eyebrow={screen.name} title={activity.title} />
      <BackLink href="/instructor/activity-bank">Activity bank</BackLink>
      <Card className={styles.toolbar}>
        <SaveStatus save={save} />
        <Button icon="eye" size="md" href={"/instructor/activity-bank/" + activity.id + "/preview"}>
          Preview
        </Button>
      </Card>
      {save.status === "error" && (
        <InlineError
          title="Couldn't save the activity"
          text={save.message + " Your edits are still here."}
          actionLabel="Save now"
          onAction={() => handleSave(content)}
        />
      )}
      <div className={columns.columns}>
        <div className={columns.wide}>
          <QuestionCard type={type} content={content} onChange={setContent} onSave={handleSave} />
        </div>
        <div className={columns.narrow + " " + styles.side}>
          <SettingsPanel type={type} content={content} onSave={handleSave} />
          <ReadyCard type={type} content={content} />
        </div>
      </div>
    </>
  );
}
