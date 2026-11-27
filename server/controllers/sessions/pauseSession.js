// File: server/controllers/sessions/pauseSession.js
// Purpose: Pauses a live session.
// Screens: SM-08, POP-08

const pauseSession = require("../../services/sessions/pauseSession");

// POST /api/sessions/:id/pause -> 200 { session }
async function pauseSessionController(req, res, next) {
  try {
    const session = await pauseSession(req.user.id, req.params.id);
    res.json({ session: session });
  } catch (err) {
    next(err);
  }
}

module.exports = pauseSessionController;
