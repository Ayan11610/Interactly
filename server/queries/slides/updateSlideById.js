// File: server/queries/slides/updateSlideById.js
// Purpose: SQL to save a slide's title and content.
// Screens: IS-04 (Presentation Editor)
// Diagram: class diagram (Slide.changeTitle(title), Slide.updateContent(content))

const db = require("../../config/db");

// Saves both fields on the slide
async function updateSlideById(slideId, fields) {
  await db.query(
    `UPDATE slides SET title = $2, content = $3, updated_at = NOW() WHERE id = $1`,
    [slideId, fields.title, fields.content]
  );
}

module.exports = updateSlideById;
