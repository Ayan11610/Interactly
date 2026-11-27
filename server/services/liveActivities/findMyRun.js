// File: server/services/liveActivities/findMyRun.js
// Purpose: The shared first step for a participant's phone: they must be in the session (and
//          let in, not waiting, removed or gone); then the activity on screen is found.
// Screens: POL-05 to POL-08, TF-05 to TF-08, QZ-05 to QZ-08
// Diagram: class diagram (SessionParticipant.validateSessionEntry())

const { findSessionForLobby } = require("../../queries/liveSessions/findSessionForJoining");
const findParticipantByUser = require("../../queries/sessionParticipants/findParticipantByUser");
const parseId = require("../../utils/parseId");
const makeError = require("../../utils/makeError");
const findRunningActivity = require("./findRunningActivity");

// Returns { session, participant, run } (run is null when the slide is not an activity)
async function findMyRun(profile, idFromUrl) {
  const sessionId = parseId(idFromUrl, "Session");
  const session = await findSessionForLobby(sessionId);
  const participant = session ? await findParticipantByUser(sessionId, profile.id) : null;
  if (!participant) {
    throw makeError(404, "You have not joined this session");
  }
  const status = participant.connection_status;
  if (status === "waiting" || status === "removed" || status === "left") {
    throw makeError(403, "The host has not let you in");
  }
  const run = await findRunningActivity(session);
  return { session: session, participant: participant, run: run };
}

module.exports = findMyRun;
