// File: server/controllers/sessions/resumeSession.js
// Purpose: Resumes a paused session.
//          Phones in the session are told the new status.
// Screens: SM-08

const resumeSession = require("../../services/sessions/resumeSession");
const { notifySessionStatus, notifyPeopleChanged } = require("../../sockets/sessions/notify");

// POST /api/sessions/:id/resume -> 200 { session }
async function resumeSessionController(req, res, next) {
  try {
    const session = await resumeSession(req.user.id, req.params.id);
    notifySessionStatus(session.id, session.status);
    await notifyPeopleChanged(session.id);
    res.json({ session: session });
  } catch (err) {
    next(err);
  }
}

module.exports = resumeSessionController;
