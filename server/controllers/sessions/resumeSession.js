// File: server/controllers/sessions/resumeSession.js
// Purpose: Resumes a paused session.
// Screens: SM-08

const resumeSession = require("../../services/sessions/resumeSession");

// POST /api/sessions/:id/resume -> 200 { session }
async function resumeSessionController(req, res, next) {
  try {
    const session = await resumeSession(req.user.id, req.params.id);
    res.json({ session: session });
  } catch (err) {
    next(err);
  }
}

module.exports = resumeSessionController;
