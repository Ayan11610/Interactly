// File: frontend/app/instructor/sessions/_sessions/sessionKinds.js
// Purpose: Which sessions each list shows, in which order, and its empty-state text.
//          active = live or paused (SM-05), upcoming = scheduled (SM-06), completed = ended (SM-07).
// Screens: SM-01, SM-05, SM-06, SM-07, ST-12, ST-13

export const sessionKinds = {
  active: {
    statuses: ["live", "paused"],
    soonestFirst: false,
    emptyTitle: "Nothing is live right now",
    emptyText: "Start a session when you are ready for class.",
  },
  upcoming: {
    statuses: ["scheduled"],
    soonestFirst: true,
    emptyTitle: "No sessions yet",
    emptyText: "Run a presentation live to create your first session.",
  },
  completed: {
    statuses: ["ended"],
    soonestFirst: false,
    emptyTitle: "No completed sessions yet",
    emptyText: "Sessions you end will be listed here.",
  },
};

// Returns the sessions of one kind. The backend sends newest first; upcoming is turned round
// so the soonest session comes first.
export function pickSessions(sessions, kind) {
  const picked = [];
  for (const session of sessions) {
    if (sessionKinds[kind].statuses.includes(session.status)) {
      picked.push(session);
    }
  }
  if (sessionKinds[kind].soonestFirst) {
    picked.reverse();
  }
  return picked;
}
