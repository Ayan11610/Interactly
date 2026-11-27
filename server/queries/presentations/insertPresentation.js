// File: server/queries/presentations/insertPresentation.js
// Purpose: SQL to add a new presentation for an instructor.
// Screens: IS-03 (Create Presentation)
// Diagram: class diagram (Presentation.createPresentation())

const db = require("../../config/db");

// Inserts the presentation and returns the new row
async function insertPresentation(instructorId, fields) {
  const result = await db.query(
    `INSERT INTO presentations (instructor_id, title, description)
     VALUES ($1, $2, $3)
     RETURNING id, title, description, file_path, created_at, updated_at`,
    [instructorId, fields.title, fields.description]
  );
  return result.rows[0];
}

module.exports = insertPresentation;
