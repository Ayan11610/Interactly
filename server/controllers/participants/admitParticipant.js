// File: server/controllers/participants/admitParticipant.js
// Purpose: Lets one person in from the waiting room.
//          Their phone and the lobby are told.
// Screens: SM-09 (Session Participants)

const { admitParticipant } = require("../../services/participants/changeParticipant");
const { notifyParticipant, notifyPeopleChanged } = require("../../sockets/sessions/notify");

// POST /api/sessions/:id/participants/:participantId/admit -> 200 { participant }
async function admitParticipantController(req, res, next) {
  try {
    const participant = await admitParticipant(req.user.id, req.params.id, req.params.participantId);
    const sessionId = Number(req.params.id);
    notifyParticipant(sessionId, participant.id, participant.connectionStatus);
    await notifyPeopleChanged(sessionId);
    res.json({ participant: participant });
  } catch (err) {
    next(err);
  }
}

module.exports = admitParticipantController;
