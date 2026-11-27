// File: server/controllers/participants/admitParticipant.js
// Purpose: Lets one person in from the waiting room.
// Screens: SM-09 (Session Participants)

const { admitParticipant } = require("../../services/participants/changeParticipant");

// POST /api/sessions/:id/participants/:participantId/admit -> 200 { participant }
async function admitParticipantController(req, res, next) {
  try {
    const participant = await admitParticipant(req.user.id, req.params.id, req.params.participantId);
    res.json({ participant: participant });
  } catch (err) {
    next(err);
  }
}

module.exports = admitParticipantController;
