// File: server/services/participants/changeParticipant.js
// Purpose: Admit and Remove for one participant of the instructor's session.
//          Admit: waiting -> connected (waiting room). Remove: -> removed when "Block rejoining"
//          is ticked (they cannot rejoin with this code), otherwise -> left (they may rejoin).
// Screens: SM-09 (Session Participants), POP-09 (Remove Participant Confirmation)
// Diagram: class diagram (SessionParticipant.updateConnectionStatus(status))

const updateConnectionStatus = require("../../queries/sessionParticipants/updateConnectionStatus");
const findParticipantsBySession = require("../../queries/sessionParticipants/findParticipantsBySession");
const findOwnSession = require("../sessions/findOwnSession");
const parseId = require("../../utils/parseId");
const makeError = require("../../utils/makeError");
const formatParticipant = require("./formatParticipant");

// Finds the participant in the session, or throws 404
async function findParticipant(sessionId, participantIdFromUrl) {
  const participantId = parseId(participantIdFromUrl, "Participant");
  const rows = await findParticipantsBySession(sessionId);
  for (const row of rows) {
    if (row.id === participantId) {
      return row;
    }
  }
  throw makeError(404, "Participant not found");
}

// Lets a person in from the waiting room. Returns the updated participant.
async function admitParticipant(instructorId, sessionIdFromUrl, participantIdFromUrl) {
  const session = await findOwnSession(instructorId, sessionIdFromUrl);
  const participant = await findParticipant(session.id, participantIdFromUrl);
  if (participant.connection_status !== "waiting") {
    throw makeError(400, "Only people in the waiting room can be admitted");
  }
  const row = await updateConnectionStatus(participant.id, session.id, "connected");
  return formatParticipant(row);
}

// Removes a person; block = true stops them rejoining. Returns the updated participant.
async function removeParticipant(instructorId, sessionIdFromUrl, participantIdFromUrl, block) {
  const session = await findOwnSession(instructorId, sessionIdFromUrl);
  const participant = await findParticipant(session.id, participantIdFromUrl);
  let status = "left";
  if (block === true) {
    status = "removed";
  }
  const row = await updateConnectionStatus(participant.id, session.id, status);
  return formatParticipant(row);
}

module.exports = { admitParticipant, removeParticipant };
