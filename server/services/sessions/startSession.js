// File: server/services/sessions/startSession.js
// Purpose: Starts a scheduled session: it goes live and its start time becomes "now".
// Screens: SM-06 (Start), SM-08, POP-06 (Start Session Confirmation), ST-35
// Diagram: class diagram (LiveSession.startSession()), sequence 5.5.8 (startSession())

const moveSession = require("./moveSession");

// Returns the live session, or throws 400 if it is not scheduled
async function startSession(instructorId, idFromUrl) {
  return moveSession(instructorId, idFromUrl, ["scheduled"], "live", "Only a session that has not started can be started");
}

module.exports = startSession;
