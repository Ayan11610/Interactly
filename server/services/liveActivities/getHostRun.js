// File: server/services/liveActivities/getHostRun.js
// Purpose: What the host's control panel and the projector show for the activity on screen:
//          the activity with its answer key, the control state, the answer counts and what
//          the activity still needs before it can be started.
// Screens: LC-01, LC-02, POL-04, POL-07, TF-04, TF-07, QZ-04, QZ-07
// Diagram: class diagram (LiveSession.monitorParticipation(), Activity.getResponses())

const findResponsesForRun = require("../../queries/activityResponses/findResponsesForRun");
const findRunningActivity = require("./findRunningActivity");
const summarizeResponses = require("./summarizeResponses");
const { formatControl, formatRunActivity } = require("./formatRun");
const { findMissing } = require("./runRules");

// session needs { id, presentation_id, current_slide_id, instructor_id }.
// Returns { activity, control, results, missing, serverNow }, or null when the slide is not an activity.
async function getHostRun(session) {
  const run = await findRunningActivity(session);
  if (!run) {
    return null;
  }
  const rows = await findResponsesForRun(session.id, run.activity.id);
  return {
    activity: formatRunActivity(run.activity, true),
    control: formatControl(run.control),
    results: summarizeResponses(run.activity, rows, run.control),
    missing: findMissing(run.activity),
    serverNow: new Date(),
  };
}

module.exports = getHostRun;
