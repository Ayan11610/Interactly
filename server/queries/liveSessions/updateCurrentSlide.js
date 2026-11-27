// File: server/queries/liveSessions/updateCurrentSlide.js
// Purpose: SQL to save which slide a running session is showing (live_sessions.current_slide_id).
//          Only a live or paused session can change slide.
// Screens: LC-01 (Live Presentation Control Panel), LC-03 (Presentation Navigation Panel)
// Diagram: ERD (LiveSession Shows Slide, via currentSlideId)

const db = require("../../config/db");

// Returns true if the session was live or paused and now shows the slide, otherwise false
async function updateCurrentSlide(sessionId, slideId) {
  const result = await db.query(
    `UPDATE live_sessions
     SET current_slide_id = $2
     WHERE id = $1 AND status IN ('live', 'paused')`,
    [sessionId, slideId]
  );
  return result.rowCount === 1;
}

module.exports = updateCurrentSlide;
