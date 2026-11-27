// File: server/controllers/sessions/listSessions.js
// Purpose: Sends the logged-in instructor's sessions.
// Screens: SM-01, SM-05, SM-06, SM-07

const getSessions = require("../../services/sessions/getSessions");

// GET /api/sessions -> 200 { sessions }
async function listSessions(req, res, next) {
  try {
    const sessions = await getSessions(req.user.id);
    res.json({ sessions: sessions });
  } catch (err) {
    next(err);
  }
}

module.exports = listSessions;
