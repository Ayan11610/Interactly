// File: server/services/sessions/findOwnSession.js
// Purpose: Loads a session from a URL id and makes sure it belongs to the instructor.
//          Someone else's session gives the same 404 as a missing one.
// Screens: SM-03, SM-04, SM-08

const findSessionById = require("../../queries/liveSessions/findSessionById");
const parseId = require("../../utils/parseId");
const makeError = require("../../utils/makeError");

// Returns the session row, or throws 404
async function findOwnSession(instructorId, idFromUrl) {
  const sessionId = parseId(idFromUrl, "Session");
  const session = await findSessionById(sessionId, instructorId);
  if (!session) {
    throw makeError(404, "Session not found");
  }
  return session;
}

module.exports = findOwnSession;
