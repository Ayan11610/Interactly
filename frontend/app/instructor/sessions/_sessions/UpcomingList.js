// File: frontend/app/instructor/sessions/_sessions/UpcomingList.js
// Purpose: A short list of the next sessions: title and "Thu 27 Nov · 11:00". The title opens
//          Edit Session Details until the session details page exists (step 6, part 2).
// Source: docs/design/screens/SM-01.html ("Upcoming")
// Screens: SM-01, GEN-01 (Next up)

import Link from "next/link";
import { formatSessionTime } from "@/services/sessionFormat";
import styles from "./Sessions.module.css";

// sessions are scheduled sessions, soonest first
export default function UpcomingList({ sessions }) {
  return (
    <ul className={styles.upcomingList}>
      {sessions.map((session) => (
        <li key={session.id}>
          <Link href={"/instructor/sessions/" + session.id + "/edit"} className={styles.upcomingTitle}>
            {session.title}
          </Link>
          <span className={styles.upcomingTime}>{formatSessionTime(session.startTime)}</span>
        </li>
      ))}
    </ul>
  );
}
