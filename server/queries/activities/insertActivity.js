// File: server/queries/activities/insertActivity.js
// Purpose: SQL to add a new activity to an instructor's activity bank.
// Screens: IS-12 (Create Activity)
// Diagram: class diagram (Activity.createActivity()), sequence 5.5.7

const db = require("../../config/db");

// Inserts the activity (status draft, empty configuration) and returns its id
async function insertActivity(instructorId, fields) {
  const result = await db.query(
    `INSERT INTO activities (instructor_id, title, activity_type, concept_tags)
     VALUES ($1, $2, $3, $4)
     RETURNING id`,
    [instructorId, fields.title, fields.activityType, fields.conceptTags]
  );
  return result.rows[0].id;
}

module.exports = insertActivity;
