// File: server/services/activities/createActivity.js
// Purpose: Adds a new activity (name, type, tags) to the instructor's activity bank.
//          It starts as a draft with no questions; the editors in step 8 add those.
// Screens: IS-12 (Create Activity)
// Diagram: class diagram (Activity.createActivity()), sequence 5.5.7
//          (createActivity(configuration, conceptTags) -> validateActivity() -> <<Activity Created>>)

const insertActivity = require("../../queries/activities/insertActivity");
const findActivityById = require("../../queries/activities/findActivityById");
const validateActivity = require("./validateActivity");
const formatActivity = require("./formatActivity");

// Checks the body, saves the activity and returns it
async function createActivity(instructorId, body) {
  const fields = validateActivity(body, null);
  const activityId = await insertActivity(instructorId, fields);
  const row = await findActivityById(activityId, instructorId);
  return formatActivity(row);
}

module.exports = createActivity;
