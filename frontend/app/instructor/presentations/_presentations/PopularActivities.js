// File: frontend/app/instructor/presentations/_presentations/PopularActivities.js
// Purpose: The "Popular activities" panel: the four activities used in the most
//          presentations, with their type and how many presentations use them.
//          An empty bank shows the shared empty state with the ST-15 text.
// Source: docs/design/screens/IS-01.html, ST-15.html
// Screens: IS-01, ST-15 (No Activities Available)

import Link from "next/link";
import Card from "@/components/ui/Card/Card";
import Table from "@/components/ui/Table/Table";
import EmptyState from "@/components/feedback/EmptyState/EmptyState";
import { activityTypes, getActivityTypeLabel } from "@/utils/activityTypes";
import styles from "@/styles/page.module.css";

const shownCount = 4;
const columns = [
  { key: "activity", label: "Activity" },
  { key: "type", label: "Type" },
  { key: "usedIn", label: "Used in" },
];

// Returns the activities used in the most presentations (most used first)
function pickPopular(activities) {
  const sorted = activities.slice();
  sorted.sort((a, b) => b.usedIn - a.usedIn);
  return sorted.slice(0, shownCount);
}

// Builds one table row for an activity
function buildRow(activity) {
  let tint = "var(--bg-sunken)";
  if (activityTypes[activity.activityType]) {
    tint = activityTypes[activity.activityType].tint;
  }
  let usedIn = activity.usedIn + " presentations";
  if (activity.usedIn === 1) {
    usedIn = "1 presentation";
  }
  return {
    activity: activity.title,
    type: (
      <span className={styles.typeChip} style={{ background: tint }}>
        {getActivityTypeLabel(activity.activityType)}
      </span>
    ),
    usedIn: usedIn,
  };
}

// activities is the instructor's whole activity bank
export default function PopularActivities({ activities }) {
  const rows = [];
  for (const activity of pickPopular(activities)) {
    rows.push(buildRow(activity));
  }

  return (
    <Card className={styles.panel}>
      <div className={styles.panelHead}>
        <h3 className={styles.panelTitle}>Popular activities</h3>
        <Link href="/instructor/activity-bank" className={styles.panelLink}>
          Activity bank
        </Link>
      </div>
      {rows.length === 0 && (
        <EmptyState
          compact
          title="Your activity bank is empty"
          text="Make a quiz, poll or true / false question to reuse in any presentation."
          actionLabel="Create activity"
          actionHref="/instructor/activity-bank/new"
        />
      )}
      {rows.length > 0 && <Table columns={columns} rows={rows} caption="Popular activities" />}
    </Card>
  );
}
