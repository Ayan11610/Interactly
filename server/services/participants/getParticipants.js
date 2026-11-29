// File: server/services/participants/getParticipants.js
// Purpose: Lists everyone in one of the instructor's sessions.
// Screens: SM-09 (Session Participants), LC-07 (Participant Management Panel)
// Diagram: class diagram (LiveSession.monitorParticipation()), sequence 5.5.8 (-> participationData)

const findParticipantsBySession = require("../../queries/sessionParticipants/findParticipantsBySession");
const findOwnSession = require("../sessions/findOwnSession");
const countAnsweredActivities = require("../../queries/activityResponses/countAnsweredActivities");
const formatParticipant = require("./formatParticipant");

// Returns { participants, activitiesRun }: the formatted participants, first to join first, and
// how many activities got answers. Throws 404 if the session is not yours.
async function getParticipants(instructorId, sessionIdFromUrl) {
  const session = await findOwnSession(instructorId, sessionIdFromUrl);
  const rows = await findParticipantsBySession(session.id);
  const participants = [];
  for (const row of rows) {
    participants.push(formatParticipant(row));
  }
  const activitiesRun = await countAnsweredActivities(session.id);
  return { participants: participants, activitiesRun: activitiesRun };
}

module.exports = getParticipants;
