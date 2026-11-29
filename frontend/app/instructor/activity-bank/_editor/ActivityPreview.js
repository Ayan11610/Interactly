// File: frontend/app/instructor/activity-bank/_editor/ActivityPreview.js
// Purpose: Preview of an activity: a participant's phone next to the projector, so the
//          instructor can try answering. Votes only live on this page (nothing is saved) and
//          move the bars on the projector straight away.
// Source: docs/design/screens/POL-03.html, TF-03.html, QZ-03.html
// Screens: POL-03 Poll Preview, TF-03 Activity Preview, QZ-03 Quiz Preview

"use client";

import { useState } from "react";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Badge from "@/components/ui/Badge/Badge";
import Button from "@/components/ui/Button/Button";
import { getActivityTypeLabel } from "@/utils/activityTypes";
import { contentFromActivity, letters } from "@/utils/activityContent";
import PreviewPhone from "./PreviewPhone";
import PreviewScreen from "./PreviewScreen";
import styles from "./Preview.module.css";

const screenIds = { poll: "POL-03", true_false: "TF-03", quiz: "QZ-03" };
const screenNames = { poll: "Poll Preview", true_false: "Activity Preview", quiz: "Quiz Preview" };

// Returns a list of zeros, one per option
function emptyCounts(options) {
  const counts = [];
  for (let index = 0; index < options.length; index++) {
    counts.push(0);
  }
  return counts;
}

// activity is the loaded activity
export default function ActivityPreview({ activity }) {
  const type = activity.activityType;
  const content = contentFromActivity(activity);
  const [counts, setCounts] = useState(() => emptyCounts(content.options));

  // Adds one vote to each picked option
  function handleSubmit(picked) {
    const next = [...counts];
    for (const index of picked) {
      next[index] = next[index] + 1;
    }
    setCounts(next);
  }

  const bars = [];
  for (let index = 0; index < content.options.length; index++) {
    let label = letters[index];
    if (type === "poll" || type === "true_false") {
      label = content.options[index].text || letters[index];
    }
    bars.push({ label: label, count: counts[index] });
  }

  const actions = (
    <>
      <Button icon="edit" size="md" href={"/instructor/activity-bank/" + activity.id}>
        Back to editor
      </Button>
      <Button icon="plus" size="md" variant="primary" href="/instructor/presentations">
        Use in presentation
      </Button>
    </>
  );

  return (
    <>
      <PageHeader screenId={screenIds[type]} eyebrow={screenNames[type]} title={"Preview: " + getActivityTypeLabel(type)} actions={actions} />
      <span className={styles.notice}>
        <Badge tone="lemon">Preview mode · answers are not saved</Badge>
      </span>
      <div className={styles.stage}>
        <PreviewPhone type={type} content={content} onSubmit={handleSubmit} />
        <PreviewScreen content={content} bars={bars} />
      </div>
    </>
  );
}
