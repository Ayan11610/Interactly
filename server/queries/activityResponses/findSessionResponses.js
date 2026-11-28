// File: server/queries/activityResponses/findSessionResponses.js
// Purpose: SQL to load every scored answer (True / False and Quiz) given in one session, with
//          the activity's question and options, oldest first. Used for the recap, the ranking
//          and answer streaks.
// Screens: QZ-08 (participant quiz results / recap), QZ-06 (streak)
// Diagram: class diagram (ActivityResponse, SessionParticipant 1 - many ActivityResponse)

const db = require("../../config/db");

// Returns rows (participation_id, display_name, activity_id, activity_type, configuration,
// response_data, is_correct, score, submitted_at)
async function findSessionResponses(sessionId) {
  const result = await db.query(
    `SELECT r.participation_id, sp.display_name, r.activity_id, a.activity_type, a.configuration,
            r.response_data, r.is_correct, r.score, r.submitted_at
     FROM activity_responses r
     JOIN session_participants sp ON sp.id = r.participation_id
     JOIN activities a ON a.id = r.activity_id
     WHERE sp.session_id = $1 AND a.activity_type IN ('quiz', 'true_false')
     ORDER BY r.submitted_at, r.participation_id`,
    [sessionId]
  );
  return result.rows;
}

module.exports = findSessionResponses;
