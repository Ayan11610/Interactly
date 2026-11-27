// File: server/controllers/sessions/startSession.js
// Purpose: Starts a scheduled session.
// Screens: SM-06, SM-08, POP-06

const startSession = require("../../services/sessions/startSession");

// POST /api/sessions/:id/start -> 200 { session }
async function startSessionController(req, res, next) {
  try {
    const session = await startSession(req.user.id, req.params.id);
    res.json({ session: session });
  } catch (err) {
    next(err);
  }
}

module.exports = startSessionController;
