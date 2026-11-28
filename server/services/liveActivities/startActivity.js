// File: server/services/liveActivities/startActivity.js
// Purpose: Starts the activity on screen: answers from an earlier run are cleared, the timer
//          is copied from the activity, and answers open after the short countdown (CAS-02).
// Screens: LC-01 (Start activity), CAS-02
// Diagram: class diagram (SessionControl.startActivity(), Activity.publishActivity()),
//          sequence 5.5.7 (publishActivity() -> <<Activity Live>>), 5.5.8

const saveSessionControl = require("../../queries/sessionControls/saveSessionControl");
const deleteResponsesForRun = require("../../queries/activityResponses/deleteResponsesForRun");
const makeError = require("../../utils/makeError");
const findOwnRun = require("./findOwnRun");
const { countdownSeconds, findMissing } = require("./runRules");

// Returns the session id, or throws 400 if the activity is not ready
async function startActivity(instructorId, idFromUrl) {
  const run = await findOwnRun(instructorId, idFromUrl);
  const missing = findMissing(run.activity);
  if (missing.length > 0) {
    throw makeError(400, "This activity still needs " + missing.join(", ") + ". Finish it in the activity editor.");
  }

  await deleteResponsesForRun(run.session.id, run.activity.id);
  const startedAt = new Date(Date.now() + countdownSeconds * 1000);
  await saveSessionControl(run.session.id, {
    activityStatus: "live",
    timeLimit: run.activity.duration,
    startedAt: startedAt,
    visibility: true,
  });
  return run.session.id;
}

module.exports = startActivity;
