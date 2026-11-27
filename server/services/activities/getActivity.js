// File: server/services/activities/getActivity.js
// Purpose: Loads one of the instructor's activities.
// Screens: IS-23 (Activity Deletion Confirmation, "used in N presentations")

const findOwnActivity = require("./findOwnActivity");
const formatActivity = require("./formatActivity");

// Returns the formatted activity, or throws 404
async function getActivity(instructorId, idFromUrl) {
  const row = await findOwnActivity(instructorId, idFromUrl);
  return formatActivity(row);
}

module.exports = getActivity;
