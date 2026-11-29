// File: frontend/app/instructor/activity-bank/_editor/PreviewPhone.js
// Purpose: The phone in the activity preview: the question and the answers, drawn exactly as
//          on a participant's phone (rows for polls, tiles otherwise). Tap one
//          to pick it (polls with "more than one choice" allow several), then Vote / Submit.
//          The tile picked shows on the button, e.g. "Submit B".
// Source: docs/design/screens/QZ-03.html, POL-03.html, TF-03.html (phone)
// Screens: POL-03, TF-03, QZ-03

"use client";

import { useState } from "react";
import Badge from "@/components/ui/Badge/Badge";
import Button from "@/components/ui/Button/Button";
import { getActivityTypeLabel } from "@/utils/activityTypes";
import { letters } from "@/utils/activityContent";
import AnswerChoices from "@/components/activity/AnswerChoices/AnswerChoices";
import styles from "./Preview.module.css";

// Returns the button text, e.g. "Vote", "Submit" or "Submit B"
function buttonText(type, picked) {
  let word = "Submit";
  if (type === "poll") {
    word = "Vote";
  }
  if (type === "quiz" && picked.length === 1) {
    return word + " " + letters[picked[0]];
  }
  return word;
}

// content is the activity's content; onSubmit(pickedIndexes) records the vote
export default function PreviewPhone({ type, content, onSubmit }) {
  const [picked, setPicked] = useState([]);
  const several = type === "poll" && content.settings.multipleChoice;

  // Picks or un-picks one tile
  function handlePick(index) {
    if (picked.includes(index)) {
      setPicked(picked.filter((place) => place !== index));
    } else if (several) {
      setPicked([...picked, index]);
    } else {
      setPicked([index]);
    }
  }

  // The answers as the phone draws them, with "Option A" in empty boxes
  const previewActivity = {
    activityType: type,
    options: content.options.map((option, index) => ({ text: option.text || "Option " + letters[index] })),
  };

  // Sends the vote and clears the choice for the next try
  function handleSubmit() {
    onSubmit(picked);
    setPicked([]);
  }

  return (
    <div className={styles.phone}>
      <div className={styles.phoneTop}>
        <span className={styles.code}>482 913</span>
        <Badge tone="peach">{getActivityTypeLabel(type)}</Badge>
      </div>
      <div className={styles.phoneMain}>
        <span className={styles.phoneQuestion}>{content.question || "Your question appears here"}</span>
        <AnswerChoices activity={previewActivity} picked={picked} onPick={handlePick} />
      </div>
      <div className={styles.phoneBottom}>
        <Button variant="primary" size="md" block onClick={handleSubmit} disabled={picked.length === 0}>
          {buttonText(type, picked)}
        </Button>
      </div>
    </div>
  );
}
