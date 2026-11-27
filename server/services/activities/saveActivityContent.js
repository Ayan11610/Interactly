// File: server/services/activities/saveActivityContent.js
// Purpose: Saves the question, options, timer and settings of one of the instructor's
//          activities (the activity editors autosave through this).
// Screens: POL-01, POL-02, TF-01, TF-02, QZ-01, QZ-02
// Diagram: class diagram (Activity.updateActivity(), Activity.validateActivity()), sequence 5.5.7

const updateActivityContent = require("../../queries/activities/updateActivityContent");
const findActivityById = require("../../queries/activities/findActivityById");
const findOwnActivity = require("./findOwnActivity");
const validateActivityContent = require("./validateActivityContent");
const formatActivity = require("./formatActivity");

// body: { question, options, duration, settings }. Returns the updated activity, or throws 404 / 400.
async function saveActivityContent(instructorId, idFromUrl, body) {
  const existing = await findOwnActivity(instructorId, idFromUrl);
  const content = validateActivityContent(existing.activity_type, body);
  await updateActivityContent(existing.id, content.configuration, content.duration);
  const row = await findActivityById(existing.id, instructorId);
  return formatActivity(row);
}

module.exports = saveActivityContent;
