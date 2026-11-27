// File: server/controllers/participants/removeParticipant.js
// Purpose: Removes one person from the session (optionally blocking them).
// Screens: SM-09, POP-09 (Remove Participant Confirmation)

const { removeParticipant } = require("../../services/participants/changeParticipant");

// POST /api/sessions/:id/participants/:participantId/remove { block? } -> 200 { participant }
async function removeParticipantController(req, res, next) {
  try {
    const body = req.body || {};
    const participant = await removeParticipant(req.user.id, req.params.id, req.params.participantId, body.block);
    res.json({ participant: participant });
  } catch (err) {
    next(err);
  }
}

module.exports = removeParticipantController;
