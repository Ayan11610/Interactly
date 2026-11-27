// File: server/controllers/liveActivities/controlActivity.js
// Purpose: The host's activity buttons on the control panel: Start, Close and Add 30s.
//          Each one changes the session's control row, tells the projector and the phones,
//          and sends back the whole live control view (same as GET /api/sessions/:id/live).
// Screens: LC-01, CAS-02, POL-04, TF-04, QZ-04

const startActivity = require("../../services/liveActivities/startActivity");
const closeActivity = require("../../services/liveActivities/closeActivity");
const addActivityTime = require("../../services/liveActivities/addActivityTime");
const getLiveControl = require("../../services/sessions/getLiveControl");
const { notifyActivityChanged } = require("../../sockets/sessions/notify");

// Builds a controller around one of the three services
function makeController(service) {
  return async function controlActivityController(req, res, next) {
    try {
      const sessionId = await service(req.user.id, req.params.id);
      notifyActivityChanged(sessionId, true);
      res.json(await getLiveControl(req.user.id, req.params.id));
    } catch (err) {
      next(err);
    }
  };
}

// POST /api/sessions/:id/activity/start, /close, /add-time -> 200 { session, slides, ..., activityRun }
module.exports = {
  startActivity: makeController(startActivity),
  closeActivity: makeController(closeActivity),
  addActivityTime: makeController(addActivityTime),
};
