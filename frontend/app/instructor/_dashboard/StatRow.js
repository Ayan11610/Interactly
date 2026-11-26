// File: frontend/app/instructor/_dashboard/StatRow.js
// Purpose: The four numbers at the top of the dashboard. They are 0 until the sessions,
//          participants and responses tables exist (steps 6 to 8); the backend fills them in.
// Screens: GEN-01

import StatCard from "@/components/StatCard/StatCard";
import styles from "./Dashboard.module.css";

// stats = { sessionsThisMonth, participants, responseRate, activitiesRun }
export default function StatRow({ stats }) {
  return (
    <div className={styles.stats}>
      <StatCard label="Sessions this month" value={stats.sessionsThisMonth} swatch="var(--action-primary)" delay={0} />
      <StatCard label="Participants" value={stats.participants} swatch="var(--activity-poll)" delay={40} />
      <StatCard label="Avg. response rate" value={stats.responseRate + "%"} swatch="var(--activity-quiz)" delay={80} />
      <StatCard label="Activities run" value={stats.activitiesRun} swatch="var(--accent-pine)" delay={120} />
    </div>
  );
}
