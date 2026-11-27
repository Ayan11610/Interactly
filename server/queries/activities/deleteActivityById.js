// File: server/queries/activities/deleteActivityById.js
// Purpose: SQL to delete an activity. Slides that show it are deleted too (ON DELETE CASCADE),
//          so it disappears from every presentation that used it.
// Screens: IS-23 (Activity Deletion Confirmation)

const db = require("../../config/db");

// Deletes the activity row
async function deleteActivityById(activityId) {
  await db.query(`DELETE FROM activities WHERE id = $1`, [activityId]);
}

module.exports = deleteActivityById;
