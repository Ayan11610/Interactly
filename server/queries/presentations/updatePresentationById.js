// File: server/queries/presentations/updatePresentationById.js
// Purpose: SQL to save a presentation's title and description.
// Screens: IS-05 (Edit Presentation Details)
// Diagram: class diagram (Presentation.updatePresentation(title))

const db = require("../../config/db");

// Saves both fields and returns the updated row
async function updatePresentationById(presentationId, fields) {
  const result = await db.query(
    `UPDATE presentations
     SET title = $2, description = $3, updated_at = NOW()
     WHERE id = $1
     RETURNING id, title, description, file_path, created_at, updated_at`,
    [presentationId, fields.title, fields.description]
  );
  return result.rows[0];
}

module.exports = updatePresentationById;
