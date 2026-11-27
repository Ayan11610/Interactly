// File: frontend/app/live/_activity/AnswerScreen.js
// Purpose: The answer screen: time left, the type chip, the question and the coloured tiles.
//          Tap a tile to pick it (a poll may allow several), then Vote / Submit. The pick can
//          change until it is sent.
// Source: docs/design/screens/POL-05.html, TF-05.html, QZ-05.html
// Screens: POL-05 Poll Participation, TF-05 True / False Participation, QZ-05 Quiz participation
// Diagram: sequence 5.5.5 (submitResponse(responseData) -> <<Response Recorded>>)

"use client";

import { useState } from "react";
import AnswerTile from "@/components/AnswerTile/AnswerTile";
import Alert from "@/components/Alert/Alert";
import Badge from "@/components/Badge/Badge";
import Button from "@/components/Button/Button";
import { useAuth } from "@/hooks/useAuth";
import { getActivityTypeLabel } from "@/services/activityTypes";
import { letters } from "@/services/activityContent";
import { submitAnswer } from "@/services/joinService";
import styles from "./Activity.module.css";

// Returns the button text: "Vote", "Submit" or "Submit B"
function buttonText(activity, picked) {
  if (activity.activityType === "poll") {
    return "Vote";
  }
  if (picked.length === 1) {
    return "Submit " + letters[picked[0]];
  }
  return "Submit";
}

// activity is the open activity; secondsLeft is null without a timer; onAnswered reloads
export default function AnswerScreen({ sessionId, activity, secondsLeft, onAnswered }) {
  const { session } = useAuth();
  const [picked, setPicked] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const several = activity.activityType === "poll" && activity.settings.multipleChoice;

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

  // Sends the answer; the page then shows "Answer sent"
  async function handleSubmit() {
    setBusy(true);
    setError("");
    try {
      await submitAnswer(session.access_token, sessionId, picked);
      onAnswered();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  let chip = getActivityTypeLabel(activity.activityType);
  if (activity.settings.points) {
    chip = chip + " · " + activity.settings.points + " pts";
  }

  return (
    <div className={styles.screen}>
      <div className={styles.topRow}>
        <Badge tone="peach">{chip}</Badge>
        {secondsLeft !== null && (
          <span className={styles.timeLeft} aria-label="Time left">
            {secondsLeft}s
          </span>
        )}
      </div>
      <h1 className={styles.question}>{activity.question}</h1>
      {several && <p className={styles.tip}>You can pick more than one.</p>}
      <div className={activity.activityType === "true_false" ? styles.stacked : styles.tiles} role="group" aria-label="Answers">
        {activity.options.map((option, index) => (
          <AnswerTile
            key={index}
            index={index}
            letter={letters[index]}
            text={option.text}
            selected={picked.includes(index)}
            dimmed={picked.length > 0 && !picked.includes(index)}
            onClick={() => handlePick(index)}
          />
        ))}
      </div>
      {error && <Alert tone="error" title="Not sent">{error}</Alert>}
      <Button variant="primary" size="lg" block onClick={handleSubmit} disabled={busy || picked.length === 0}>
        {picked.length === 0 ? "Pick an answer" : buttonText(activity, picked)}
      </Button>
    </div>
  );
}
