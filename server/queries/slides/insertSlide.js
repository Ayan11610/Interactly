// File: server/queries/slides/insertSlide.js
// Purpose: SQL to add one slide to a presentation.
// Screens: IS-03 (PDF pages become slides), IS-04 (Presentation Editor, "Add slide")

const db = require("../../config/db");

// Inserts the slide and returns its id
async function insertSlide(presentationId, fields) {
  const result = await db.query(
    `INSERT INTO slides (presentation_id, title, content, slide_order, slide_type, activity_id)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING id`,
    [presentationId, fields.title, fields.content, fields.slideOrder, fields.slideType, fields.activityId]
  );
  return result.rows[0].id;
}

module.exports = insertSlide;
