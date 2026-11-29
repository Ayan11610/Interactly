// File: server/queries/activityResponses/countAnsweredActivities.js
// Purpose: SQL to count the activities in one session that got at least one answer
//          (the "of 2" in the participant list's "Answered 2/2").
// Screens: SM-09 (Session Participants), LC-07 (Participant Management Panel)

const db = require("../../config/db");

// Returns the number of answered activities in the session
async function countAnsweredActivities(sessionId) {
  const result = await db.query(
    `SELECT COUNT(DISTINCT r.activity_id) AS total
     FROM activity_responses r
     JOIN session_participants p ON p.id = r.participation_id
     WHERE p.session_id = $1`,
    [sessionId]
  );
  return Number(result.rows[0].total);
}

module.exports = countAnsweredActivities;
