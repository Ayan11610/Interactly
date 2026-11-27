// File: frontend/app/instructor/live-control/_live/ActivityControlCard.js
// Purpose: The control panel's main card when the slide on screen is an activity. Before it
//          starts: what is missing, or "Start activity". While it runs: the countdown or time
//          left, "19 / 26 answered", the live bars, "Close and show results" and "Add 30s".
//          After it closes: responses, % correct, average time, the bars and "Run again".
// Source: docs/design/screens/POL-04.html, POL-07.html (also TF-04 / TF-07, QZ-04 / QZ-07)
// Screens: LC-01, POL-04, POL-07, TF-04, TF-07, QZ-04, QZ-07, CAS-02

"use client";

import Card from "@/components/Card/Card";
import Button from "@/components/Button/Button";
import ResultBars from "@/components/ResultBars/ResultBars";
import StatCard from "@/components/StatCard/StatCard";
import { useActivityClock } from "@/hooks/useActivityClock";
import { makeBars, correctText, formatSeconds } from "@/services/runLabels";
import styles from "./ActivityControl.module.css";

// Returns the line under the question, e.g. "Starts in 3", "0:34 left", "Time's up"
function clockText(clock) {
  if (clock.phase === "countdown") {
    return "Starts in " + clock.countdown;
  }
  if (clock.phase === "timeup") {
    return "Time's up";
  }
  if (clock.phase === "open" && clock.secondsLeft !== null) {
    return formatSeconds(clock.secondsLeft) + " left";
  }
  if (clock.phase === "open") {
    return "No time limit";
  }
  return "";
}

// run is the live view's activityRun; connected is how many people are here;
// onAction("start" | "close" | "add-time") runs a button; projectorHref opens LC-02
export default function ActivityControlCard({ run, connected, busy, onAction, projectorHref }) {
  const clock = useActivityClock(run.control, run.serverNow);
  const activity = run.activity;
  const results = run.results;
  const status = run.control.status;
  const isPoll = activity.activityType === "poll";

  let correctPercent = 0;
  if (results.answered > 0) {
    correctPercent = Math.round((results.correctCount / results.answered) * 100);
  }

  return (
    <Card>
      <div className={styles.head}>
        <h3 className={styles.question}>{activity.question || activity.title}</h3>
        <Button icon="presentation" size="md" href={projectorHref} target="_blank" rel="noopener">
          Open projector
        </Button>
      </div>

      {status === "idle" && run.missing.length > 0 && (
        <p className={styles.note}>
          This activity still needs {run.missing.join(", ")}. Finish it in the activity editor first.
        </p>
      )}
      {status === "idle" && run.missing.length === 0 && (
        <div className={styles.idle}>
          <p className={styles.note}>Answers open on every phone after a short "get ready" countdown.</p>
          <Button icon="play" size="md" variant="primary" onClick={() => onAction("start")} disabled={busy}>
            Start activity
          </Button>
        </div>
      )}

      {status === "live" && (
        <p className={styles.meta}>
          <span>{clockText(clock)}</span>
          <span>{results.answered + " / " + connected + " answered"}</span>
        </p>
      )}
      {status === "closed" && (
        <div className={styles.stats}>
          <StatCard label="Responses" value={results.answered} />
          {!isPoll && <StatCard label="Correct" value={correctPercent + "%"} />}
          <StatCard label="Avg. time" value={results.averageSeconds === null ? "–" : results.averageSeconds + "s"} />
        </div>
      )}

      {status !== "idle" && <ResultBars bars={makeBars(activity, results.counts)} />}
      {status === "closed" && !isPoll && <p className={styles.note}>Correct answer: {correctText(activity)}</p>}

      {status === "live" && (
        <div className={styles.buttons}>
          <Button icon="reports" size="md" variant="primary" onClick={() => onAction("close")} disabled={busy}>
            Close and show results
          </Button>
          {run.control.timeLimit !== null && (
            <Button icon="clock" size="md" onClick={() => onAction("add-time")} disabled={busy}>
              Add 30s
            </Button>
          )}
        </div>
      )}
      {status === "closed" && (
        <div className={styles.buttons}>
          <Button icon="refresh" size="md" onClick={() => onAction("start")} disabled={busy}>
            Run again
          </Button>
        </div>
      )}
    </Card>
  );
}
