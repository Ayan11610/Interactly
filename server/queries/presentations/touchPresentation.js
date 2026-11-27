// File: server/queries/presentations/touchPresentation.js
// Purpose: SQL to mark a presentation as just edited (used when its slides change),
//          so "Edited 2h ago" on the library cards stays correct.
// Screens: IS-02 (Presentation Library), IS-04 (Presentation Editor)

const db = require("../../config/db");

// Sets updated_at to now
async function touchPresentation(presentationId) {
  await db.query(`UPDATE presentations SET updated_at = NOW() WHERE id = $1`, [presentationId]);
}

module.exports = touchPresentation;
