// File: frontend/app/instructor/sessions/_sessions/SessionStats.js
// Purpose: The four numbers at the top of the Sessions dashboard. "Avg. attendance" is the
//          average number of people in completed sessions ("—" when none has ended yet).
// Source: docs/design/screens/SM-01.html
// Screens: SM-01 Session Dashboard

import StatCard from "@/components/StatCard/StatCard";
import shared from "../../presentations/_presentations/Presentations.module.css";

const week = 7 * 24 * 60 * 60 * 1000;

// Counts the numbers from the full session list
function countStats(sessions) {
  const now = new Date();
  const stats = { live: 0, upcomingWeek: 0, completed: 0, completedThisMonth: 0, people: 0 };
  for (const session of sessions) {
    const start = new Date(session.startTime);
    if (session.status === "live" || session.status === "paused") {
      stats.live = stats.live + 1;
    }
    if (session.status === "scheduled" && start - now < week) {
      stats.upcomingWeek = stats.upcomingWeek + 1;
    }
    if (session.status === "ended") {
      stats.completed = stats.completed + 1;
      stats.people = stats.people + session.participantCount;
      if (start.getFullYear() === now.getFullYear() && start.getMonth() === now.getMonth()) {
        stats.completedThisMonth = stats.completedThisMonth + 1;
      }
    }
  }
  return stats;
}

// sessions is every session of the instructor
export default function SessionStats({ sessions }) {
  const stats = countStats(sessions);
  let attendance = "—";
  if (stats.completed > 0) {
    attendance = Math.round(stats.people / stats.completed);
  }
  return (
    <div className={shared.stats}>
      <StatCard label="Live now" value={stats.live} swatch="var(--answer-c)" delay={0} />
      <StatCard label="Upcoming this week" value={stats.upcomingWeek} swatch="var(--answer-a)" delay={40} />
      <StatCard label="Completed" value={stats.completed} note={"+" + stats.completedThisMonth + " this month"} swatch="var(--answer-b)" delay={80} />
      <StatCard label="Avg. attendance" value={attendance} swatch="var(--accent-pine)" delay={120} />
    </div>
  );
}
