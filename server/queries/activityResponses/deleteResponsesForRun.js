// File: server/queries/activityResponses/deleteResponsesForRun.js
// Purpose: SQL to clear the answers to one activity in one session, so starting the activity
//          again ("Run again") begins with no answers.
// Screens: LC-01 (start activity)

const db = require("../../config/db");

// Deletes the answers given in this session to this activity
async function deleteResponsesForRun(sessionId, activityId) {
  await db.query(
    `DELETE FROM activity_responses r
     USING session_participants sp
     WHERE sp.id = r.participation_id AND sp.session_id = $1 AND r.activity_id = $2`,
    [sessionId, activityId]
  );
}

module.exports = deleteResponsesForRun;
