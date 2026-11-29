// File: frontend/app/instructor/activity-bank/_editor/ReadyCard.js
// Purpose: Tells the instructor whether the activity can be run in a session, and if not,
//          what is still missing (question, empty options, correct answer).
// Screens: POL-02, TF-02, QZ-02

import Card from "@/components/ui/Card/Card";
import Badge from "@/components/ui/Badge/Badge";
import { findMissing } from "@/utils/activityContent";
import styles from "./ActivityEditor.module.css";

// type is the activity type; content is the editor's content
export default function ReadyCard({ type, content }) {
  const missing = findMissing(type, content);

  return (
    <Card>
      <h3 className={styles.sectionTitle}>Ready to run</h3>
      {missing.length === 0 ? (
        <p className={styles.readyText}>
          <Badge tone="mint">Ready</Badge> Add it to a presentation and run it in a session.
        </p>
      ) : (
        <ul className={styles.missing}>
          {missing.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </Card>
  );
}
