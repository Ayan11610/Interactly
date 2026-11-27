// File: server/queries/presentations/findPresentationById.js
// Purpose: SQL to load one presentation, only if it belongs to the given instructor.
// Screens: IS-04 (Presentation Editor), IS-05 (Edit Presentation Details), IS-22

const db = require("../../config/db");

// Returns the presentation row, or null if it does not exist or belongs to someone else
async function findPresentationById(presentationId, instructorId) {
  const result = await db.query(
    `SELECT id, title, description, file_path, created_at, updated_at
     FROM presentations
     WHERE id = $1 AND instructor_id = $2`,
    [presentationId, instructorId]
  );

  if (result.rows.length === 0) {
    return null;
  }
  return result.rows[0];
}

module.exports = findPresentationById;
