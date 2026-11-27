// File: server/services/sessions/pauseSession.js
// Purpose: Pauses a live session.
// Screens: SM-08, POP-08 (Pause Session Confirmation)
// Diagram: class diagram (LiveSession.pauseSession(): void), activity diagram (Pause Session)

const moveSession = require("./moveSession");

// Returns the paused session, or throws 400 if it is not live
async function pauseSession(instructorId, idFromUrl) {
  return moveSession(instructorId, idFromUrl, ["live"], "paused", "Only a live session can be paused");
}

module.exports = pauseSession;
