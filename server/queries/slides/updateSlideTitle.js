// File: server/queries/slides/updateSlideTitle.js
// Purpose: SQL to save only a slide's title. The text is saved by updateSlideContent.js, so a
//          title save and a text save sent at the same time can never undo each other.
// Screens: IS-04 (Presentation Editor)
// Diagram: class diagram (Slide.changeTitle(title))

const db = require("../../config/db");

// Saves the slide's title (null = no title)
async function updateSlideTitle(slideId, title) {
  await db.query(`UPDATE slides SET title = $2, updated_at = NOW() WHERE id = $1`, [slideId, title]);
}

module.exports = updateSlideTitle;
