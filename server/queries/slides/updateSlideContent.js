// File: server/queries/slides/updateSlideContent.js
// Purpose: SQL to save only a slide's text. The title is saved by updateSlideTitle.js.
// Screens: IS-04 (Presentation Editor)
// Diagram: class diagram (Slide.updateContent(content))

const db = require("../../config/db");

// Saves the slide's text (null = no text)
async function updateSlideContent(slideId, content) {
  await db.query(`UPDATE slides SET content = $2, updated_at = NOW() WHERE id = $1`, [slideId, content]);
}

module.exports = updateSlideContent;
