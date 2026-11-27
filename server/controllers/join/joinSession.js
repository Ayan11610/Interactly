// File: server/controllers/join/joinSession.js
// Purpose: A participant or guest joins a session with its code; the host's pages and the lobby are told.
// Screens: SM-13 (Join), SM-19 to SM-25

const joinSession = require("../../services/join/joinSession");
const { notifyPeopleChanged } = require("../../sockets/sessions/notify");

// POST /api/join { code, displayName? } -> 200 { session, participant }; errors carry a reason
async function joinSessionController(req, res, next) {
  try {
    const result = await joinSession(req.profile, req.body || {});
    await notifyPeopleChanged(result.session.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

module.exports = joinSessionController;
