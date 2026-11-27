// File: server/queries/activities/findActivitiesByInstructor.js
// Purpose: SQL to list one instructor's activity bank, newest first, with how many
//          presentations use each activity. activityType filters by type (null = all types).
// Screens: IS-01 (Popular activities), IS-10 (Activity Bank), IS-11 (Activity Library)

const db = require("../../config/db");

// Returns the instructor's activities, optionally only one type
async function findActivitiesByInstructor(instructorId, activityType) {
  const result = await db.query(
    `SELECT a.id, a.title, a.activity_type, a.status, a.concept_tags, a.created_at, a.updated_at,
            COUNT(DISTINCT s.presentation_id)::int AS used_in
     FROM activities a
     LEFT JOIN slides s ON s.activity_id = a.id
     WHERE a.instructor_id = $1 AND ($2::text IS NULL OR a.activity_type = $2)
     GROUP BY a.id
     ORDER BY a.updated_at DESC`,
    [instructorId, activityType]
  );
  return result.rows;
}

module.exports = findActivitiesByInstructor;
