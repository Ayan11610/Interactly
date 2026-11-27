// File: server/controllers/sessions/endSession.js
// Purpose: Ends a live or paused session.
//          Phones in the session are told the new status.
// Screens: SM-08, POP-07

const endSession = require("../../services/sessions/endSession");
const { notifySessionStatus, notifyPeopleChanged } = require("../../sockets/sessions/notify");

// POST /api/sessions/:id/end -> 200 { session }
async function endSessionController(req, res, next) {
  try {
    const session = await endSession(req.user.id, req.params.id);
    notifySessionStatus(session.id, session.status);
    await notifyPeopleChanged(session.id);
    res.json({ session: session });
  } catch (err) {
    next(err);
  }
}

module.exports = endSessionController;
