// File: frontend/app/instructor/live-control/_live/LatestAnswers.js
// Purpose: The "Latest responses" card next to a running activity: the last five people who
//          answered and how long ago ("Someone" when an anonymous poll hides names).
// Source: docs/design/screens/POL-04.html (Latest responses)
// Screens: POL-04, TF-04, QZ-04

import Card from "@/components/ui/Card/Card";
import Avatar from "@/components/ui/Avatar/Avatar";
import { getInitials } from "@/utils/userDisplay";
import styles from "./ActivityControl.module.css";

// Returns "just now" or "12s" for how long ago the answer came in
function secondsAgo(value) {
  const seconds = Math.max(0, Math.round((Date.now() - new Date(value).getTime()) / 1000));
  if (seconds < 3) {
    return "just now";
  }
  if (seconds < 60) {
    return seconds + "s";
  }
  return Math.floor(seconds / 60) + "m";
}

// latest is [{ name, submittedAt }], newest first
export default function LatestAnswers({ latest }) {
  return (
    <Card>
      <h3 className={styles.cardTitle}>Latest responses</h3>
      {latest.length === 0 && <p className={styles.note}>No answers yet.</p>}
      <ul className={styles.latest}>
        {latest.map((answer, index) => (
          <li key={index}>
            <Avatar initials={getInitials(answer.name)} size={30} decorative />
            <span className={styles.latestName}>{answer.name}</span>
            <span className={styles.latestTime}>{secondsAgo(answer.submittedAt)}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
