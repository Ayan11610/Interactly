// File: server/services/activities/deleteActivity.js
// Purpose: Deletes one of the instructor's activities. It is removed from every
//          presentation that used it (its slides are deleted with it).
// Screens: IS-23 (Activity Deletion Confirmation)

const deleteActivityById = require("../../queries/activities/deleteActivityById");
const findOwnActivity = require("./findOwnActivity");

// Deletes the activity, or throws 404
async function deleteActivity(instructorId, idFromUrl) {
  const activity = await findOwnActivity(instructorId, idFromUrl);
  await deleteActivityById(activity.id);
}

module.exports = deleteActivity;
