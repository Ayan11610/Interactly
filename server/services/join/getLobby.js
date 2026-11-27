// File: server/services/join/getLobby.js
// Purpose: What a participant's phone shows after joining: the session, their own place in it
//          and who else is connected. Only people who joined the session may see it.
// Screens: SM-14 (Session Lobby), SM-15 (waiting room), SM-17 (ended)

const { findSessionForLobby } = require("../../queries/liveSessions/findSessionForJoining");
const findParticipantByUser = require("../../queries/sessionParticipants/findParticipantByUser");
const findConnectedNames = require("../../queries/sessionParticipants/findConnectedNames");
const parseId = require("../../utils/parseId");
const makeError = require("../../utils/makeError");
const makeReasonError = require("../../utils/makeReasonError");
const formatParticipant = require("../participants/formatParticipant");
const formatLobbySession = require("./formatLobbySession");

// How many names the lobby shows as avatars (the count shows everyone)
const shownNames = 8;

// Returns { session, participant, people: { names, connectedCount } } or throws 404 / 403
async function getLobby(profile, sessionIdFromUrl) {
  const sessionId = parseId(sessionIdFromUrl, "Session");
  const session = await findSessionForLobby(sessionId);
  if (!session) {
    throw makeError(404, "You have not joined this session");
  }
  const participant = await findParticipantByUser(sessionId, profile.id);
  if (!participant) {
    throw makeError(404, "You have not joined this session");
  }
  if (participant.connection_status === "removed") {
    throw makeReasonError(403, "The host removed you from this session", "blocked");
  }

  const names = await findConnectedNames(sessionId);
  return {
    session: formatLobbySession(session),
    participant: formatParticipant(participant),
    people: { names: names.slice(0, shownNames), connectedCount: names.length },
  };
}

module.exports = getLobby;
