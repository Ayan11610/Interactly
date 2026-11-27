// File: server/queries/slides/updateSlideOrder.js
// Purpose: SQL to set the position of one slide.
// Screens: IS-04 (Presentation Editor, moving slides)
// Diagram: class diagram (Slide.reorderSlide(newOrder))

const db = require("../../config/db");

// Saves the slide's new position (1 = first)
async function updateSlideOrder(slideId, slideOrder) {
  await db.query(`UPDATE slides SET slide_order = $2 WHERE id = $1`, [slideId, slideOrder]);
}

module.exports = updateSlideOrder;
