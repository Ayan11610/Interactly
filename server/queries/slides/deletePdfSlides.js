// File: server/queries/slides/deletePdfSlides.js
// Purpose: SQL to delete every PDF page slide of a presentation (before a new PDF replaces them).
// Screens: IS-03 (Create Presentation, "Upload slides")

const db = require("../../config/db");

// Deletes the presentation's pdf_page slides
async function deletePdfSlides(presentationId) {
  await db.query(
    `DELETE FROM slides WHERE presentation_id = $1 AND slide_type = 'pdf_page'`,
    [presentationId]
  );
}

module.exports = deletePdfSlides;
