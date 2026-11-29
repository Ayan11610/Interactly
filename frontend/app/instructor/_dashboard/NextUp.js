// File: frontend/app/instructor/_dashboard/NextUp.js
// Purpose: The "Next up" panel: the instructor's next three scheduled sessions (same list as
//          the SM-01 "Upcoming" panel). With none it shows the shared empty state (ST-12 text).
// Screens: GEN-01, ST-12 (No Sessions Available)

import Link from "next/link";
import Card from "@/components/ui/Card/Card";
import EmptyState from "@/components/feedback/EmptyState/EmptyState";
import UpcomingList from "@/components/session/UpcomingList/UpcomingList";
import styles from "./Dashboard.module.css";

// sessions is the list from the backend (soonest first)
export default function NextUp({ sessions }) {
  return (
    <Card>
      <div className={styles.panelHead}>
        <h3 className={styles.panelTitle}>Next up</h3>
        <Link href="/instructor/sessions" className={styles.panelLink}>
          All sessions
        </Link>
      </div>
      {sessions.length === 0 && (
        <EmptyState
          compact
          title="No sessions yet"
          text="Run a presentation live to create your first session."
          actionLabel="Create session"
          actionHref="/instructor/sessions/new"
        />
      )}
      {sessions.length > 0 && <UpcomingList sessions={sessions} />}
    </Card>
  );
}
