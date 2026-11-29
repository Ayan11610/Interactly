// File: frontend/app/(participant)/live/_activity/PhoneActivity.js
// Purpose: A participant's phone while an activity is on screen. It follows the shared clock:
//          the "Get ready" countdown (CAS-02), the answer screen, "Answer sent" while waiting,
//          "Time's up" if no answer was sent, and the results once the host closes it.
// Screens: CAS-02, POL-05 to POL-08, TF-05 to TF-08, QZ-05 to QZ-08
// Diagram: state machine (Participant Session: Waiting for Activity -> Answering -> Feedback),
//          sequences 5.5.4 and 5.5.5

"use client";

import { useActivityClock } from "@/hooks/useActivityClock";
import CountdownScreen from "./CountdownScreen";
import AnswerScreen from "./AnswerScreen";
import WaitingScreen from "./WaitingScreen";
import ResultScreen from "./ResultScreen";

// mine is GET /api/join/:id/activity; onAnswered reloads it; onDone goes back to the lobby
export default function PhoneActivity({ sessionId, mine, onAnswered, onDone }) {
  const clock = useActivityClock(mine.control, mine.serverNow);
  const activity = mine.activity;

  if (clock.phase === "countdown") {
    return <CountdownScreen activity={activity} countdown={clock.countdown} />;
  }
  if (clock.phase === "closed" && !mine.control.visibility) {
    return <WaitingScreen activity={activity} myAnswer={mine.myAnswer} results={null} locked />;
  }
  if (clock.phase === "closed") {
    const recapHref = "/live/" + sessionId + "/recap";
    return <ResultScreen activity={activity} myAnswer={mine.myAnswer} results={mine.results} recapHref={recapHref} onDone={onDone} />;
  }
  if (clock.phase === "open" && !mine.myAnswer) {
    return <AnswerScreen sessionId={sessionId} activity={activity} secondsLeft={clock.secondsLeft} onAnswered={onAnswered} />;
  }
  return <WaitingScreen activity={activity} myAnswer={mine.myAnswer} results={mine.results} />;
}
