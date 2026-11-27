// File: server/services/sessions/resumeSession.js
// Purpose: Resumes a paused session (it goes live again).
// Screens: SM-08
// Diagram: class diagram (LiveSession.resumeSession(): boolean), activity diagram (Resume Session)

const moveSession = require("./moveSession");

// Returns the live session, or throws 400 if it is not paused
async function resumeSession(instructorId, idFromUrl) {
  return moveSession(instructorId, idFromUrl, ["paused"], "live", "Only a paused session can be resumed");
}

module.exports = resumeSession;
