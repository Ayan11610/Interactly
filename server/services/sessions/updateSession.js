// File: server/services/sessions/updateSession.js
// Purpose: Saves changes to a session that has not started yet: its presentation, planned
//          start time, access mode and waiting room. Live or ended sessions cannot be edited.
// Screens: SM-03 (Edit Session Details)
// Diagram: class diagram (UserAccessSetting.configureAccess(mode), setApprovalRequired(required))

const updateSessionPlan = require("../../queries/liveSessions/updateSessionPlan");
const updateAccessSetting = require("../../queries/userAccessSettings/updateAccessSetting");
const findSessionById = require("../../queries/liveSessions/findSessionById");
const makeError = require("../../utils/makeError");
const findOwnSession = require("./findOwnSession");
const validateSession = require("./validateSession");
const formatSession = require("./formatSession");

// body: { presentationId?, startTime?, accessMode?, requiresApproval? }. Returns the session.
async function updateSession(instructorId, idFromUrl, body) {
  const existing = await findOwnSession(instructorId, idFromUrl);
  if (existing.status !== "scheduled") {
    throw makeError(400, "Only sessions that have not started can be edited");
  }

  const fields = await validateSession(instructorId, body, existing);
  await updateSessionPlan(existing.id, fields);
  await updateAccessSetting(existing.id, fields);

  const row = await findSessionById(existing.id, instructorId);
  return formatSession(row);
}

module.exports = updateSession;
