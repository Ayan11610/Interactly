// File: server/controllers/sessions/endSession.js
// Purpose: Ends a live or paused session.
// Screens: SM-08, POP-07

const endSession = require("../../services/sessions/endSession");

// POST /api/sessions/:id/end -> 200 { session }
async function endSessionController(req, res, next) {
  try {
    const session = await endSession(req.user.id, req.params.id);
    res.json({ session: session });
  } catch (err) {
    next(err);
  }
}

module.exports = endSessionController;
