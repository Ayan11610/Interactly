// File: server/services/join/checkSessionEntry.js
// Purpose: Decides whether a person may enter a session. Each refusal carries a reason code
//          that the join page turns into its screen:
//          not_started -> SM-21, ended -> SM-25, expired (ended over 7 days ago) -> SM-22,
//          blocked (removed by the host) -> SM-24, full (plan limit reached) -> SM-23.
// Screens: SM-21 to SM-25
// Diagram: class diagram (SessionParticipant.validateSessionEntry()), sequence 5.5.3
//          (invalid -> <<Invalid or Inactive Session>>)

const { plans, defaultPlanType } = require("../../config/plans");
const countPeopleIn = require("../../queries/sessionParticipants/countPeopleIn");
const makeReasonError = require("../../utils/makeReasonError");

const linkDays = 7;
const day = 24 * 60 * 60 * 1000;

// session is the session row; existing is the person's earlier row in it (or null).
// Returns nothing when entry is fine, otherwise throws.
async function checkSessionEntry(session, existing) {
  if (session.status === "scheduled") {
    throw makeReasonError(409, "This session is not open yet", "not_started");
  }
  if (session.status === "ended") {
    const endedAgo = Date.now() - new Date(session.end_time).getTime();
    if (endedAgo > linkDays * day) {
      throw makeReasonError(410, "This session has expired", "expired", { days: linkDays });
    }
    throw makeReasonError(410, "This session already ended", "ended", { endTime: session.end_time });
  }
  if (existing && existing.connection_status === "removed") {
    throw makeReasonError(403, "The host removed you from this session", "blocked");
  }

  // People already inside can always come back; newcomers need a free place
  const alreadyIn = existing && ["waiting", "connected", "away"].includes(existing.connection_status);
  if (!alreadyIn) {
    // Subscriptions are not built yet, so every instructor is on the default (Free) plan
    const limit = plans[defaultPlanType].limits.participantsPerSession;
    const peopleIn = await countPeopleIn(session.id);
    if (peopleIn >= limit) {
      throw makeReasonError(409, "This session is full", "full", { limit: limit });
    }
  }
}

module.exports = checkSessionEntry;
