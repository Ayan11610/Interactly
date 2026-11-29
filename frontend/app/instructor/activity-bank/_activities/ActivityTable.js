// File: frontend/app/instructor/activity-bank/_activities/ActivityTable.js
// Purpose: The activity table: name, type, how many presentations use it, when it was last
//          used, and the row buttons. "Add" (IS-19) is greyed out until a later phase:
//          activities are added from the presentation editor's "Add slide". The trash button
//          opens the IS-23 pop-up (same icon-button approach as the presentation cards).
//          Clicking anywhere on a row opens that activity's editor.
// Source: docs/design/screens/IS-10.html
// Screens: IS-10 Activity Bank, IS-11 Activity Library, IS-23

"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import Table from "@/components/Table/Table";
import Button from "@/components/Button/Button";
import IconButton from "@/components/IconButton/IconButton";
import { activityTypes, getActivityTypeLabel } from "@/services/activityTypes";
import shared from "../../presentations/_presentations/Presentations.module.css";
import styles from "./Activities.module.css";

const columns = [
  { key: "activity", label: "Activity" },
  { key: "type", label: "Type" },
  { key: "usedIn", label: "Used in" },
  { key: "lastUsed", label: "Last used" },
  { key: "actions", label: "" },
];

// Returns "1 presentation" / "3 presentations" / "Not used yet"
function usedInText(count) {
  if (count === 0) {
    return "Not used yet";
  }
  if (count === 1) {
    return "1 presentation";
  }
  return count + " presentations";
}

// activities to show; onDelete(activity) opens the delete pop-up
export default function ActivityTable({ activities, onDelete }) {
  const router = useRouter();
  const rows = [];
  for (const activity of activities) {
    rows.push({
      activity: (
        <Link href={"/instructor/activity-bank/" + activity.id} className={styles.name}>
          {activity.title}
        </Link>
      ),
      type: (
        <span className={shared.typeChip} style={{ background: activityTypes[activity.activityType].tint }}>
          {getActivityTypeLabel(activity.activityType)}
        </span>
      ),
      usedIn: usedInText(activity.usedIn),
      // Activities are run in live sessions (step 6), so none has been used yet
      lastUsed: "Never",
      actions: (
        <span className={styles.actions}>
          <Button disabled title="Coming soon">
            Add
          </Button>
          <IconButton icon="trash" label={"Delete " + activity.title} bare onClick={() => onDelete(activity)} />
        </span>
      ),
    });
  }
  // Opens the editor of the clicked row's activity
  function openRow(rowIndex) {
    router.push("/instructor/activity-bank/" + activities[rowIndex].id);
  }

  return <Table columns={columns} rows={rows} caption="Activities" onRowClick={openRow} />;
}
