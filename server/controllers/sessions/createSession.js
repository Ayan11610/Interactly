// File: server/controllers/sessions/createSession.js
// Purpose: Creates a scheduled session with a new join code.
// Screens: SM-02 (Create Session)

const createSession = require("../../services/sessions/createSession");

// POST /api/sessions { presentationId, startTime, accessMode?, requiresApproval? } -> 201 { session }
async function createSessionController(req, res, next) {
  try {
    const session = await createSession(req.user.id, req.body || {});
    res.status(201).json({ session: session });
  } catch (err) {
    next(err);
  }
}

module.exports = createSessionController;
