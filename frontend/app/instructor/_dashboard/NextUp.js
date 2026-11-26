// File: frontend/app/instructor/_dashboard/NextUp.js
// Purpose: The "Next up" panel with the instructor's coming sessions. Sessions are built
//          in step 6, so for now the list is always empty and the panel shows the shared
//          empty state (ST-12 text). Step 6 adds the session rows here.
// Screens: GEN-01, ST-12 (No Sessions Available)

import Link from "next/link";
import Card from "@/components/Card/Card";
import EmptyState from "@/components/EmptyState/EmptyState";
import styles from "./Dashboard.module.css";

// sessions is the list from the backend (empty until step 6)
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
          actionHref="/instructor/sessions"
        />
      )}
    </Card>
  );
}
