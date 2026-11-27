// File: server/controllers/liveActivities/getMyActivity.js
// Purpose: Sends a participant's phone the activity on screen and their own answer.
// Screens: CAS-02, POL-05 to POL-08, TF-05 to TF-08, QZ-05 to QZ-08

const getParticipantActivity = require("../../services/liveActivities/getParticipantActivity");

// GET /api/join/:sessionId/activity -> 200 { activity, control, myAnswer, results, serverNow }
async function getMyActivityController(req, res, next) {
  try {
    res.json(await getParticipantActivity(req.profile, req.params.sessionId));
  } catch (err) {
    next(err);
  }
}

module.exports = getMyActivityController;
