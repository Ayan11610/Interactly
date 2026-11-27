// File: server/services/activities/findOwnActivity.js
// Purpose: Loads an activity from a URL id and makes sure it belongs to the instructor.
//          Someone else's activity gives the same 404 as a missing one.
// Screens: IS-10, IS-11, IS-23

const findActivityById = require("../../queries/activities/findActivityById");
const parseId = require("../../utils/parseId");
const makeError = require("../../utils/makeError");

// Returns the activity row, or throws 404
async function findOwnActivity(instructorId, idFromUrl) {
  const activityId = parseId(idFromUrl, "Activity");
  const activity = await findActivityById(activityId, instructorId);
  if (!activity) {
    throw makeError(404, "Activity not found");
  }
  return activity;
}

module.exports = findOwnActivity;
