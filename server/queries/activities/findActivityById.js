// File: server/queries/activities/findActivityById.js
// Purpose: SQL to load one activity, only if it belongs to the given instructor,
//          with how many presentations use it.
// Screens: IS-04 (linking an activity to a slide), IS-23 (Activity Deletion Confirmation)

const db = require("../../config/db");

// Returns the activity row, or null if it does not exist or belongs to someone else
async function findActivityById(activityId, instructorId) {
  const result = await db.query(
    `SELECT a.id, a.title, a.activity_type, a.instructions, a.duration, a.status,
            a.configuration, a.concept_tags, a.created_at, a.updated_at,
            (SELECT COUNT(DISTINCT s.presentation_id)::int FROM slides s WHERE s.activity_id = a.id) AS used_in
     FROM activities a
     WHERE a.id = $1 AND a.instructor_id = $2`,
    [activityId, instructorId]
  );

  if (result.rows.length === 0) {
    return null;
  }
  return result.rows[0];
}

module.exports = findActivityById;
