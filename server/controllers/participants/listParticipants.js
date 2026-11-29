// File: server/controllers/participants/listParticipants.js
// Purpose: Sends everyone in one of the instructor's sessions.
// Screens: SM-09 (Session Participants)

const getParticipants = require("../../services/participants/getParticipants");

// GET /api/sessions/:id/participants -> 200 { participants, activitiesRun }
async function listParticipants(req, res, next) {
  try {
    const list = await getParticipants(req.user.id, req.params.id);
    res.json({ participants: list.participants, activitiesRun: list.activitiesRun });
  } catch (err) {
    next(err);
  }
}

module.exports = listParticipants;
