// File: server/services/join/joinSession.js
// Purpose: A participant or guest joins a session with its 6-digit code. The session is
//          checked (validateSessionEntry), then the person is added or brought back:
//          "waiting" if the host turned on the waiting room, otherwise "connected".
// Screens: SM-13 (Join), SM-14 / SM-15, SM-19 to SM-25
// Diagram: sequence 5.5.3 (joinSession(sessionCode, displayName) -> validateSessionEntry()
//          -> updateConnectionStatus(status) -> <<Joined Session>>), activity diagram (Join Live Session)

const { findSessionByCode } = require("../../queries/liveSessions/findSessionForJoining");
const findParticipantByUser = require("../../queries/sessionParticipants/findParticipantByUser");
const saveParticipant = require("../../queries/sessionParticipants/saveParticipant");
const makeReasonError = require("../../utils/makeReasonError");
const formatParticipant = require("../participants/formatParticipant");
const checkSessionEntry = require("./checkSessionEntry");
const chooseDisplayName = require("./chooseDisplayName");
const formatLobbySession = require("./formatLobbySession");

// Returns true if the person was let in before (so the waiting room does not hold them again)
function wasAdmitted(existing) {
  return existing !== null && ["connected", "away", "left"].includes(existing.connection_status);
}

// profile is the logged-in person's profile; body = { code, displayName? }.
// Returns { session, participant }.
async function joinSession(profile, body) {
  const code = String(body.code || "").replace(/\s/g, "");
  if (!/^[0-9]{6}$/.test(code)) {
    throw makeReasonError(400, "Session codes have 6 digits", "invalid_code");
  }
  const session = await findSessionByCode(code);
  if (!session) {
    throw makeReasonError(404, "No session uses this code", "not_found", { code: code });
  }

  const existing = await findParticipantByUser(session.id, profile.id);
  await checkSessionEntry(session, existing);

  const displayName = chooseDisplayName(profile, session.access_mode === "code_names", body.displayName);
  let status = "connected";
  if (session.requires_approval && !wasAdmitted(existing)) {
    status = "waiting";
  }

  const row = await saveParticipant({
    sessionId: session.id,
    userId: profile.id,
    displayName: displayName,
    isGuest: profile.role === "guest",
    status: status,
  });
  return { session: formatLobbySession(session), participant: formatParticipant(row) };
}

module.exports = joinSession;
