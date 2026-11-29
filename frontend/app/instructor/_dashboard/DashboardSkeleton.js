// File: frontend/app/instructor/_dashboard/DashboardSkeleton.js
// Purpose: What the dashboard shows while its numbers load: the greeting, then grey
//          shimmering boxes where the stat cards and the two panels will be.
// Screens: ST-02 (Dashboard Loading)

import Skeleton from "@/components/ui/Skeleton/Skeleton";
import DashboardHeader from "./DashboardHeader";
import styles from "./Dashboard.module.css";

// name is the profile name, used for the greeting
export default function DashboardSkeleton({ name }) {
  return (
    <>
      <DashboardHeader name={name} />
      <div className={styles.skeletonStats} role="status" aria-label="Loading the dashboard">
        <Skeleton height={96} />
        <Skeleton height={96} />
        <Skeleton height={96} />
        <Skeleton height={96} />
      </div>
      <div className={styles.skeletonPanels}>
        <Skeleton height={300} />
        <Skeleton height={300} />
      </div>
    </>
  );
}
