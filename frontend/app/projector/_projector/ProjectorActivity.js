// File: frontend/app/projector/_projector/ProjectorActivity.js
// Purpose: The projector during an activity: the "Get ready" countdown (CAS-02), then the
//          question with the answer tiles, the time left and how many answered (a poll with
//          live bars shows the bars instead), "Answers locked" while the host holds the
//          results back, and after it closes the results with the correct answer.
// Source: docs/design/screens/LC-02.dc.html, CAS-02.html, QZ-03.html (projector bars)
// Screens: LC-02, CAS-02, POL-07, TF-07, QZ-07

"use client";

import AnswerTile from "@/components/activity/AnswerTile/AnswerTile";
import ResultBars from "@/components/activity/ResultBars/ResultBars";
import { useActivityClock } from "@/hooks/useActivityClock";
import { getActivityTypeLabel } from "@/utils/activityTypes";
import { letters } from "@/utils/activityContent";
import { makeBars, correctText, formatSeconds } from "@/utils/runLabels";
import ProjectorMessage from "./ProjectorMessage";
import styles from "./ProjectorActivity.module.css";

// Returns the small line above the question, e.g. "Quiz · 0:34" or "Poll · Time's up"
function eyebrow(activity, clock) {
  let text = getActivityTypeLabel(activity.activityType);
  if (clock.phase === "open" && clock.secondsLeft !== null) {
    text = text + " · " + formatSeconds(clock.secondsLeft);
  } else if (clock.phase === "timeup") {
    text = text + " · Time's up";
  } else if (clock.phase === "closed") {
    text = text + " · Results";
  }
  return text;
}

// run is the live view's activityRun
export default function ProjectorActivity({ run }) {
  const clock = useActivityClock(run.control, run.serverNow);
  const activity = run.activity;

  if (clock.phase === "countdown") {
    return <ProjectorMessage title={String(clock.countdown)} text="Get ready… answers open on your phone." />;
  }

  if (clock.phase === "closed" && !run.control.visibility) {
    return <ProjectorMessage title="Answers locked" text="Results coming up." />;
  }

  const closed = clock.phase === "closed";
  const liveBars = activity.activityType === "poll" && activity.settings.showLiveBars && clock.phase !== "idle";
  const showBars = closed || liveBars;

  return (
    <div className={styles.activity}>
      <span className={styles.activityTop}>
        <span>{eyebrow(activity, clock)}</span>
        {clock.phase !== "idle" && <span>{run.results.answered} answered</span>}
      </span>
      <h1 className={styles.activityQuestion}>{activity.question || activity.title}</h1>
      {showBars && <ResultBars bars={makeBars(activity, run.results.counts)} height="34vh" />}
      {closed && activity.activityType !== "poll" && <p className={styles.correct}>Correct answer: {correctText(activity)}</p>}
      {!showBars && (
        <div className={styles.tiles}>
          {activity.options.map((option, index) => (
            <AnswerTile key={index} index={index} letter={letters[index]} text={option.text} />
          ))}
        </div>
      )}
    </div>
  );
}
