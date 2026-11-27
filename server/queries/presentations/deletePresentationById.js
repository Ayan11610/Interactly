// File: server/queries/presentations/deletePresentationById.js
// Purpose: SQL to delete a presentation. Its slides go with it (ON DELETE CASCADE).
// Screens: IS-22 (Presentation Deletion Confirmation)
// Diagram: class diagram (Presentation.deletePresentation())

const db = require("../../config/db");

// Deletes the presentation row
async function deletePresentationById(presentationId) {
  await db.query(`DELETE FROM presentations WHERE id = $1`, [presentationId]);
}

module.exports = deletePresentationById;
