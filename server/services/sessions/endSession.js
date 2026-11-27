// File: server/services/sessions/endSession.js
// Purpose: Ends a live or paused session: it stops accepting people and responses, and
//          everyone still in it is marked as left.
// Screens: SM-08, POP-07 (End Session Confirmation), ST-36
// Diagram: class diagram (LiveSession.endSession()), sequence 5.5.8 (endSession() -> <<Session Ended>>),
//          activity diagram (End Session & Stop Accepting Responses)

const markEveryoneLeft = require("../../queries/sessionParticipants/markEveryoneLeft");
const moveSession = require("./moveSession");

// Returns the ended session, or throws 400 if it is not live or paused
async function endSession(instructorId, idFromUrl) {
  const session = await moveSession(instructorId, idFromUrl, ["live", "paused"], "ended", "Only a live or paused session can be ended");
  await markEveryoneLeft(session.id);
  session.connectedCount = 0;
  session.waitingCount = 0;
  return session;
}

module.exports = endSession;
