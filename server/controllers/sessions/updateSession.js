// File: server/controllers/sessions/updateSession.js
// Purpose: Saves changes to a session that has not started yet.
// Screens: SM-03 (Edit Session Details)

const updateSession = require("../../services/sessions/updateSession");

// PATCH /api/sessions/:id { presentationId?, startTime?, accessMode?, requiresApproval? } -> 200 { session }
async function updateSessionController(req, res, next) {
  try {
    const session = await updateSession(req.user.id, req.params.id, req.body || {});
    res.json({ session: session });
  } catch (err) {
    next(err);
  }
}

module.exports = updateSessionController;
