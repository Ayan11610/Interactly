// File: server/services/liveActivities/showActivityResults.js
// Purpose: Shows the results of a locked activity to the room (phones and projector).
// Screens: LC-01 ("Show results"), POL-07, TF-07, QZ-07, POL-08, TF-08, QZ-08
// Diagram: class diagram (SessionControl.changeVisibility(visible))

const saveSessionControl = require("../../queries/sessionControls/saveSessionControl");
const makeError = require("../../utils/makeError");
const findOwnRun = require("./findOwnRun");

// Returns the session id, or throws 400 if the activity is not closed
async function showActivityResults(instructorId, idFromUrl) {
  const run = await findOwnRun(instructorId, idFromUrl);
  if (!run.control || run.control.activity_status !== "closed") {
    throw makeError(400, "Lock or close the activity first");
  }
  await saveSessionControl(run.session.id, {
    activityStatus: "closed",
    timeLimit: run.control.time_limit,
    startedAt: run.control.started_at,
    visibility: true,
  });
  return run.session.id;
}

module.exports = showActivityResults;
