// File: frontend/app/instructor/help/_help/HelpTopic.js
// Purpose: One topic of the Help page: a card with its questions; each question opens to show
//          the answer (plain <details>, so it also works with the keyboard and screen readers).
// Screens: GEN-05 Help & Support

import Card from "@/components/ui/Card/Card";
import Icon from "@/components/ui/Icon/Icon";
import styles from "./Help.module.css";

// topic = { topic, questions: [{ q, a }] }; openAll opens every answer (while searching)
export default function HelpTopic({ topic, openAll }) {
  return (
    <Card>
      <h3 className={styles.topicTitle}>{topic.topic}</h3>
      <div className={styles.questions}>
        {topic.questions.map((item) => (
          <details key={item.q + (openAll ? "-open" : "")} className={styles.question} open={openAll}>
            <summary className={styles.summary}>
              <span>{item.q}</span>
              <Icon name="chevron-down" />
            </summary>
            <p className={styles.answer}>{item.a}</p>
          </details>
        ))}
      </div>
    </Card>
  );
}
