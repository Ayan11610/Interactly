// File: frontend/app/(participant)/live/_recap/RecapLists.js
// Purpose: The two lists under the recap card: "Your answers" (right or wrong, the question,
//          what they picked and the points) and "Around you" (the people ranked just above
//          and below them, with their own row highlighted).
// Source: docs/design/screens/QZ-08.html ("Your answers", "Around you")
// Screens: QZ-08 Participant quiz results

import Icon from "@/components/ui/Icon/Icon";
import styles from "./RecapLists.module.css";

// answers = [{ question, answer, isCorrect, score }]; around = [{ rank, name, points, isMe }]
export default function RecapLists({ answers, around }) {
  return (
    <>
      <section aria-label="Your answers">
        <h2 className={styles.listTitle}>Your answers</h2>
        {answers.length === 0 && <p className={styles.small}>You haven't answered a quiz or true / false yet.</p>}
        <ul className={styles.list}>
          {answers.map((item, index) => (
            <li key={index} className={styles.row}>
              <span className={item.isCorrect ? styles.right : styles.wrong} aria-label={item.isCorrect ? "Right" : "Wrong"}>
                <Icon name={item.isCorrect ? "check" : "close"} size={16} />
              </span>
              <span className={styles.rowText}>
                <strong>{item.question}</strong>
                <span className={styles.small}>{item.answer}</span>
              </span>
              <span className={styles.rowPoints}>{"+" + item.score}</span>
            </li>
          ))}
        </ul>
      </section>
      <section aria-label="Leaderboard around you">
        <h2 className={styles.listTitle}>Around you</h2>
        <ul className={styles.list}>
          {around.map((person) => (
            <li key={person.rank} className={person.isMe ? styles.row + " " + styles.me : styles.row}>
              <span className={styles.rowRank}>{person.rank}</span>
              <span className={styles.rowText}>{person.isMe ? person.name + " (you)" : person.name}</span>
              <span className={styles.rowPoints}>{person.points}</span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
