// File: frontend/components/session/SessionStatusBadge/SessionStatusBadge.js
// Purpose: The status chip for a session: "Live" with the pulsing dot, "Paused", "Scheduled"
//          or "Ended".
// Source: docs/design/screens/SM-05.html, SM-08.html (status chips)
// Screens: SM-04, SM-05, SM-08

import Badge from "@/components/ui/Badge/Badge";

const badges = {
  scheduled: { tone: "cream", label: "Scheduled" },
  live: { tone: "mint", label: "Live" },
  paused: { tone: "lemon", label: "Paused" },
  ended: { tone: "white", label: "Ended" },
};

// status is the session's status
export default function SessionStatusBadge({ status }) {
  const badge = badges[status];
  return (
    <Badge tone={badge.tone} live={status === "live"}>
      {badge.label}
    </Badge>
  );
}
