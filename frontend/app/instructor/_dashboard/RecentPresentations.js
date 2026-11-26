// File: frontend/app/instructor/_dashboard/RecentPresentations.js
// Purpose: The "Recent presentations" panel. Presentations are built in step 7, so for now
//          the list is always empty and the panel shows the shared empty state (ST-11 text).
//          Step 7 adds the presentation cards here.
// Screens: GEN-01, ST-11 (No Presentations Available)

import Link from "next/link";
import Card from "@/components/Card/Card";
import EmptyState from "@/components/EmptyState/EmptyState";
import styles from "./Dashboard.module.css";

// presentations is the list from the backend (empty until step 7)
export default function RecentPresentations({ presentations }) {
  return (
    <Card>
      <div className={styles.panelHead}>
        <h3 className={styles.panelTitle}>Recent presentations</h3>
        <Link href="/instructor/presentations" className={styles.panelLink}>
          Library
        </Link>
      </div>
      {presentations.length === 0 && (
        <EmptyState
          compact
          title="No presentations yet"
          text="Start with a template or a blank deck."
          actionLabel="Create presentation"
          actionHref="/instructor/presentations"
        />
      )}
    </Card>
  );
}
