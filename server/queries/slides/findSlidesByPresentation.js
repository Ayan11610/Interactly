// File: server/queries/slides/findSlidesByPresentation.js
// Purpose: SQL to load a presentation's slides in order. Activity slides also get the
//          linked activity's title and type, so the editor can show them.
// Screens: IS-04 (Presentation Editor)
// Diagram: class diagram (Presentation.getSlides())

const db = require("../../config/db");

// Returns the slides of the presentation, first slide first
async function findSlidesByPresentation(presentationId) {
  const result = await db.query(
    `SELECT s.id, s.presentation_id, s.title, s.content, s.slide_order, s.slide_type,
            s.activity_id, a.title AS activity_title, a.activity_type
     FROM slides s
     LEFT JOIN activities a ON a.id = s.activity_id
     WHERE s.presentation_id = $1
     ORDER BY s.slide_order, s.id`,
    [presentationId]
  );
  return result.rows;
}

module.exports = findSlidesByPresentation;
