// File: server/services/liveActivities/closeActivity.js
// Purpose: Closes the running activity: no more answers, and everyone sees the results.
// Screens: LC-01 ("Close and show results"), POL-07, TF-07, QZ-07, POL-08, TF-08, QZ-08
// Diagram: class diagram (Activity.closeActivity(), SessionControl.pauseActivity())

const saveSessionControl = require("../../queries/sessionControls/saveSessionControl");
const makeError = require("../../utils/makeError");
const findOwnRun = require("./findOwnRun");

// Returns the session id, or throws 400 if no activity is live
async function closeActivity(instructorId, idFromUrl) {
  const run = await findOwnRun(instructorId, idFromUrl);
  if (!run.control || run.control.activity_status !== "live") {
    throw makeError(400, "No activity is running");
  }
  await saveSessionControl(run.session.id, {
    activityStatus: "closed",
    timeLimit: run.control.time_limit,
    startedAt: run.control.started_at,
  });
  return run.session.id;
}

module.exports = closeActivity;
