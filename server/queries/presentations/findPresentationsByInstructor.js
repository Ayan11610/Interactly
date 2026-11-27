// File: server/queries/presentations/findPresentationsByInstructor.js
// Purpose: SQL to list one instructor's presentations, most recently edited first,
//          with how many slides and activity slides each one has.
// Screens: IS-01 (Presentation Dashboard), IS-02 (Presentation Library)

const db = require("../../config/db");

// Returns every presentation of the instructor (newest edit first)
async function findPresentationsByInstructor(instructorId) {
  const result = await db.query(
    `SELECT p.id, p.title, p.description, p.file_path, p.created_at, p.updated_at,
            COUNT(s.id)::int AS slide_count,
            COUNT(s.activity_id)::int AS activity_count
     FROM presentations p
     LEFT JOIN slides s ON s.presentation_id = p.id
     WHERE p.instructor_id = $1
     GROUP BY p.id
     ORDER BY p.updated_at DESC`,
    [instructorId]
  );
  return result.rows;
}

module.exports = findPresentationsByInstructor;
