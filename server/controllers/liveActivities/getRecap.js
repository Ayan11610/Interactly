// File: server/controllers/liveActivities/getRecap.js
// Purpose: Sends a participant their recap of the session's True / False and Quiz activities.
// Screens: QZ-08, SM-17 ("See your recap")

const getRecap = require("../../services/liveActivities/getRecap");

// GET /api/join/:sessionId/recap -> 200 { session, correct, answered, points, rank, ... }
async function getRecapController(req, res, next) {
  try {
    res.json(await getRecap(req.profile, req.params.sessionId));
  } catch (err) {
    next(err);
  }
}

module.exports = getRecapController;
