// File: server/queries/activityResponses/saveActivityResponse.js
// Purpose: SQL to save one participant's answer to one activity. Answering again (when
//          retries are allowed) replaces the earlier answer.
// Screens: POL-05, POL-06, TF-05, TF-06, QZ-05, QZ-06
// Diagram: class diagram (ActivityResponse.submitResponse()), sequence 5.5.5

const db = require("../../config/db");

// response = { participationId, activityId, responseData, isCorrect, score }
async function saveActivityResponse(response) {
  await db.query(
    `INSERT INTO activity_responses (participation_id, activity_id, response_data, is_correct, score)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (participation_id, activity_id)
     DO UPDATE SET response_data = $3, is_correct = $4, score = $5, submitted_at = NOW()`,
    [response.participationId, response.activityId, JSON.stringify(response.responseData), response.isCorrect, response.score]
  );
}

module.exports = saveActivityResponse;
