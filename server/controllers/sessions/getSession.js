// File: server/controllers/sessions/getSession.js
// Purpose: Sends one session.
// Screens: SM-03 (Edit Session Details), SM-04, SM-08

const getSession = require("../../services/sessions/getSession");

// GET /api/sessions/:id -> 200 { session }
async function getSessionController(req, res, next) {
  try {
    const session = await getSession(req.user.id, req.params.id);
    res.json({ session: session });
  } catch (err) {
    next(err);
  }
}

module.exports = getSessionController;
