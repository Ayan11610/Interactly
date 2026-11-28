// File: server/services/liveActivities/addActivityTime.js
// Purpose: Gives the running activity 30 more seconds (only when it has a timer).
// Screens: LC-01, POL-04 ("Add 30s")
// Diagram: class diagram (SessionControl.timeLimit)

const saveSessionControl = require("../../queries/sessionControls/saveSessionControl");
const makeError = require("../../utils/makeError");
const findOwnRun = require("./findOwnRun");

const extraSeconds = 30;

// Returns the session id, or throws 400 if nothing with a timer is running
async function addActivityTime(instructorId, idFromUrl) {
  const run = await findOwnRun(instructorId, idFromUrl);
  if (!run.control || run.control.activity_status !== "live" || run.control.time_limit === null) {
    throw makeError(400, "Only a running activity with a timer can get more time");
  }
  await saveSessionControl(run.session.id, {
    activityStatus: "live",
    timeLimit: run.control.time_limit + extraSeconds,
    startedAt: run.control.started_at,
    visibility: run.control.visibility,
  });
  return run.session.id;
}

module.exports = addActivityTime;
