// File: server/controllers/join/getLobby.js
// Purpose: Sends what a participant's phone shows after joining.
// Screens: SM-14, SM-15, SM-17

const getLobby = require("../../services/join/getLobby");

// GET /api/join/:sessionId -> 200 { session, participant, people }
async function getLobbyController(req, res, next) {
  try {
    const lobby = await getLobby(req.profile, req.params.sessionId);
    res.json(lobby);
  } catch (err) {
    next(err);
  }
}

module.exports = getLobbyController;
