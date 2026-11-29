// File: frontend/app/(participant)/live/_activity/ResultScreen.js
// Purpose: The participant's results after the host closes the activity: what they picked,
//          whether it was right and their points (True / False and Quiz), the winning option
//          (Poll), and the class's bars. "Back to session" returns to the lobby.
// Source: docs/design/screens/POL-08.html, TF-08.html, QZ-06-correct.html, QZ-06-wrong.html,
//         QZ-06-perfect.html, QZ-06-streak.html
// Screens: POL-08, TF-08, QZ-08, QZ-06 feedback states (correct, perfect, streak, wrong, time's up)
// Diagram: sequence 5.5.4 (feedback, score back to the participant)

import Badge from "@/components/ui/Badge/Badge";
import Button from "@/components/ui/Button/Button";
import ResultBars from "@/components/activity/ResultBars/ResultBars";
import { makeBars, correctText } from "@/utils/runLabels";
import { pickedText } from "./WaitingScreen";
import styles from "./Activity.module.css";

// Returns { title, text } for the top of the results
function headline(activity, myAnswer, results) {
  if (activity.activityType === "poll") {
    let title = "Thanks for voting";
    if (myAnswer) {
      title = "You voted " + pickedText(activity, myAnswer.choices);
    }
    return { title: title, text: winnerText(activity, results) };
  }
  if (!results) {
    return { title: "Answer sent", text: "The host is keeping the results for now." };
  }
  const answer = "The answer was " + correctText(activity) + ".";
  if (!myAnswer) {
    return { title: "Time's up", text: answer };
  }
  if (myAnswer.perfect) {
    return { title: "Perfect answer", text: "Right, and lightning fast. " + answer };
  }
  if (myAnswer.isCorrect) {
    return { title: "Nailed it", text: answer };
  }
  return { title: "Not quite", text: answer };
}

// Returns "Graphs won with 54%" for a poll
function winnerText(activity, results) {
  if (!results || results.answered === 0) {
    return "";
  }
  let best = 0;
  let total = 0;
  for (let index = 0; index < results.counts.length; index++) {
    total = total + results.counts[index];
    if (results.counts[index] > results.counts[best]) {
      best = index;
    }
  }
  return activity.options[best].text + " won with " + Math.round((results.counts[best] / total) * 100) + "%";
}

// myAnswer is { choices, isCorrect, score, streak, perfect } or null; results are the class
// counts or null; recapHref opens the participant's recap (QZ-08)
export default function ResultScreen({ activity, myAnswer, results, recapHref, onDone }) {
  const words = headline(activity, myAnswer, results);
  const scored = myAnswer && myAnswer.score !== null && results;
  const streak = scored && myAnswer.streak >= 2;

  return (
    <div className={styles.screen}>
      <span className={styles.eyebrow}>Your results</span>
      <h1 className={styles.question}>{words.title}</h1>
      {words.text && <p className={styles.tip}>{words.text}</p>}
      {scored && (
        <span className={styles.badges}>
          <Badge tone={myAnswer.isCorrect ? "mint" : "white"}>{"+" + myAnswer.score + " pts"}</Badge>
          {streak && <Badge tone="lime">{myAnswer.streak + " in a row"}</Badge>}
        </span>
      )}
      {results && (
        <>
          <h2 className={styles.subTitle}>The class</h2>
          <ResultBars bars={makeBars(activity, results.counts)} showCounts={activity.activityType === "true_false"} />
        </>
      )}
      {activity.activityType !== "poll" && (
        <Button variant="primary" size="lg" block href={recapHref}>
          See your recap
        </Button>
      )}
      <Button size="lg" block onClick={onDone}>
        Back to session
      </Button>
    </div>
  );
}
