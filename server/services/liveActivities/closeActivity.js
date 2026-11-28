// File: server/services/liveActivities/closeActivity.js
// Purpose: Closes the running activity: no more answers. "Close and show results" shows the
//          results to everyone at once; "Lock" keeps them hidden until "Show results".
// Screens: LC-01, POL-04 ("Lock"), POL-07, TF-07, QZ-07, POL-08, TF-08, QZ-08
// Diagram: class diagram (Activity.closeActivity(), SessionControl.pauseActivity(),
//          changeVisibility(visible))

const saveSessionControl = require("../../queries/sessionControls/saveSessionControl");
const makeError = require("../../utils/makeError");
const findOwnRun = require("./findOwnRun");

// visible = whether the room sees the results now. Returns the session id, or throws 400.
async function closeActivity(instructorId, idFromUrl, visible) {
  const run = await findOwnRun(instructorId, idFromUrl);
  if (!run.control || run.control.activity_status !== "live") {
    throw makeError(400, "No activity is running");
  }
  await saveSessionControl(run.session.id, {
    activityStatus: "closed",
    timeLimit: run.control.time_limit,
    startedAt: run.control.started_at,
    visibility: visible,
  });
  return run.session.id;
}

module.exports = closeActivity;
