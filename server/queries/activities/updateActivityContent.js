// File: server/queries/activities/updateActivityContent.js
// Purpose: SQL to save what the activity editor sets: the question, options and settings
//          (configuration, stored as JSON) and the timer (duration, in seconds).
// Screens: POL-01, POL-02, TF-01, TF-02, QZ-01, QZ-02
// Diagram: class diagram (Activity.updateActivity())

const db = require("../../config/db");

// Saves the configuration and the duration on the activity
async function updateActivityContent(activityId, configuration, duration) {
  await db.query(
    `UPDATE activities SET configuration = $2, duration = $3, updated_at = NOW() WHERE id = $1`,
    [activityId, JSON.stringify(configuration), duration]
  );
}

module.exports = updateActivityContent;
