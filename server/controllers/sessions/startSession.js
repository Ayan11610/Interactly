// File: server/controllers/sessions/startSession.js
// Purpose: Starts a scheduled session.
//          Phones in the session are told the new status.
// Screens: SM-06, SM-08, POP-06

const startSession = require("../../services/sessions/startSession");
const { notifySessionStatus, notifyPeopleChanged } = require("../../sockets/sessions/notify");

// POST /api/sessions/:id/start -> 200 { session }
async function startSessionController(req, res, next) {
  try {
    const session = await startSession(req.user.id, req.params.id);
    notifySessionStatus(session.id, session.status);
    await notifyPeopleChanged(session.id);
    res.json({ session: session });
  } catch (err) {
    next(err);
  }
}

module.exports = startSessionController;
