// File: server/queries/slides/deleteSlideById.js
// Purpose: SQL to delete one slide.
// Screens: IS-04 (Presentation Editor)
// Diagram: class diagram (Slide.deleteSlide())

const db = require("../../config/db");

// Deletes the slide row
async function deleteSlideById(slideId) {
  await db.query(`DELETE FROM slides WHERE id = $1`, [slideId]);
}

module.exports = deleteSlideById;
