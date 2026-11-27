// File: server/services/sessions/getSessions.js
// Purpose: Lists the logged-in instructor's sessions. The session pages split them by status
//          (live / paused, scheduled, ended) themselves.
// Screens: SM-01, SM-05, SM-06, SM-07

const findSessionsByInstructor = require("../../queries/liveSessions/findSessionsByInstructor");
const formatSession = require("./formatSession");

// Returns the formatted sessions, newest start time first
async function getSessions(instructorId) {
  const rows = await findSessionsByInstructor(instructorId);
  const sessions = [];
  for (const row of rows) {
    sessions.push(formatSession(row));
  }
  return sessions;
}

module.exports = getSessions;
