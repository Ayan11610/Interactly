// File: server/queries/presentations/updatePresentationFile.js
// Purpose: SQL to save the Storage path of a presentation's uploaded PDF.
// Screens: IS-03 (Create Presentation, "Upload slides")

const db = require("../../config/db");

// Saves the file path and marks the presentation as just edited
async function updatePresentationFile(presentationId, filePath) {
  await db.query(
    `UPDATE presentations SET file_path = $2, updated_at = NOW() WHERE id = $1`,
    [presentationId, filePath]
  );
}

module.exports = updatePresentationFile;
