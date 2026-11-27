// File: server/services/activities/updateActivity.js
// Purpose: Saves a new name and/or tags for one of the instructor's activities.
// Screens: IS-10, IS-11 (Activity Bank / Library)
// Diagram: class diagram (Activity.updateActivity()), sequence 5.5.7

const updateActivityById = require("../../queries/activities/updateActivityById");
const findActivityById = require("../../queries/activities/findActivityById");
const findOwnActivity = require("./findOwnActivity");
const validateActivity = require("./validateActivity");
const formatActivity = require("./formatActivity");

// body: { title?, conceptTags? }. Returns the updated activity, or throws 404 / 400.
async function updateActivity(instructorId, idFromUrl, body) {
  const existing = await findOwnActivity(instructorId, idFromUrl);
  const fields = validateActivity(body, existing);
  await updateActivityById(existing.id, fields);
  const row = await findActivityById(existing.id, instructorId);
  return formatActivity(row);
}

module.exports = updateActivity;
