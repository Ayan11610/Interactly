// File: server/services/activities/getActivities.js
// Purpose: Lists the logged-in instructor's activity bank, optionally one type only.
// Screens: IS-01 (Popular activities), IS-10 (Activity Bank), IS-11 (Activity Library)

const findActivitiesByInstructor = require("../../queries/activities/findActivitiesByInstructor");
const activityTypes = require("../../config/activityTypes");
const makeError = require("../../utils/makeError");
const formatActivity = require("./formatActivity");

// type comes from ?type= in the URL (undefined = all types). Returns formatted activities.
async function getActivities(instructorId, type) {
  let activityType = null;
  if (type !== undefined) {
    if (!activityTypes.includes(type)) {
      throw makeError(400, "Unknown activity type");
    }
    activityType = type;
  }

  const rows = await findActivitiesByInstructor(instructorId, activityType);
  const activities = [];
  for (const row of rows) {
    activities.push(formatActivity(row));
  }
  return activities;
}

module.exports = getActivities;
