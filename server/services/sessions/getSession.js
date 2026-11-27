// File: server/services/sessions/getSession.js
// Purpose: Loads one of the instructor's sessions.
// Screens: SM-03 (Edit Session Details), SM-04, SM-08

const findOwnSession = require("./findOwnSession");
const formatSession = require("./formatSession");

// Returns the formatted session, or throws 404
async function getSession(instructorId, idFromUrl) {
  const row = await findOwnSession(instructorId, idFromUrl);
  return formatSession(row);
}

module.exports = getSession;
