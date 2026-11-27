// File: server/controllers/sessions/pauseSession.js
// Purpose: Pauses a live session.
//          Phones in the session are told the new status.
// Screens: SM-08, POP-08

const pauseSession = require("../../services/sessions/pauseSession");
const { notifySessionStatus, notifyPeopleChanged } = require("../../sockets/sessions/notify");

// POST /api/sessions/:id/pause -> 200 { session }
async function pauseSessionController(req, res, next) {
  try {
    const session = await pauseSession(req.user.id, req.params.id);
    notifySessionStatus(session.id, session.status);
    await notifyPeopleChanged(session.id);
    res.json({ session: session });
  } catch (err) {
    next(err);
  }
}

module.exports = pauseSessionController;
