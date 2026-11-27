// File: server/services/sessions/moveSession.js
// Purpose: The shared step behind Start, Pause, Resume and End: checks the session belongs to
//          the instructor, moves it to the new status if its current status allows it, and
//          returns the updated session.
// Screens: SM-04, SM-06, SM-08, POP-06, POP-07, POP-08
// Diagram: state machine (Session Ready -> Live Session <-> Paused -> Session Ended)

const changeSessionStatus = require("../../queries/liveSessions/changeSessionStatus");
const findSessionById = require("../../queries/liveSessions/findSessionById");
const makeError = require("../../utils/makeError");
const findOwnSession = require("./findOwnSession");
const formatSession = require("./formatSession");

// fromStatuses lists the statuses the move is allowed from; refusal is the 400 message otherwise
async function moveSession(instructorId, idFromUrl, fromStatuses, toStatus, refusal) {
  const session = await findOwnSession(instructorId, idFromUrl);
  const changed = await changeSessionStatus(session.id, fromStatuses, toStatus);
  if (!changed) {
    throw makeError(400, refusal);
  }
  const row = await findSessionById(session.id, instructorId);
  return formatSession(row);
}

module.exports = moveSession;
