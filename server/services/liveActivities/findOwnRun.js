// File: server/services/liveActivities/findOwnRun.js
// Purpose: The shared first step of Start, Close and Add time: the session must be the
//          instructor's and live, and the slide on screen must be an activity.
// Screens: LC-01 (activity controls)
// Diagram: class diagram (SessionControl.validateControlAction())

const findOwnSession = require("../sessions/findOwnSession");
const makeError = require("../../utils/makeError");
const findRunningActivity = require("./findRunningActivity");

// Returns { session, activity, control }, or throws 404 / 400
async function findOwnRun(instructorId, idFromUrl) {
  const session = await findOwnSession(instructorId, idFromUrl);
  if (session.status !== "live") {
    throw makeError(400, "The session must be live to run an activity");
  }
  const run = await findRunningActivity({ ...session, instructor_id: instructorId });
  if (!run) {
    throw makeError(400, "The slide on screen is not an activity");
  }
  return { session: session, activity: run.activity, control: run.control };
}

module.exports = findOwnRun;
