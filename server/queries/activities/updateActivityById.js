// File: server/queries/activities/updateActivityById.js
// Purpose: SQL to save an activity's name and tags. The questions (configuration) are
//          saved by the activity editors in step 8.
// Screens: IS-10, IS-11 (Activity Bank / Library)
// Diagram: class diagram (Activity.updateActivity())

const db = require("../../config/db");

// Saves both fields on the activity
async function updateActivityById(activityId, fields) {
  await db.query(
    `UPDATE activities SET title = $2, concept_tags = $3, updated_at = NOW() WHERE id = $1`,
    [activityId, fields.title, fields.conceptTags]
  );
}

module.exports = updateActivityById;
