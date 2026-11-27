// File: server/controllers/liveActivities/submitResponse.js
// Purpose: Saves a participant's answer and tells the host's pages (and the phones, for
//          live poll bars) that the results changed.
// Screens: POL-05 / POL-06, TF-05 / TF-06, QZ-05 / QZ-06

const submitResponse = require("../../services/liveActivities/submitResponse");
const { notifyActivityChanged } = require("../../sockets/sessions/notify");

// POST /api/join/:sessionId/responses { choices } -> 201 { choices }
async function submitResponseController(req, res, next) {
  try {
    const saved = await submitResponse(req.profile, req.params.sessionId, req.body || {});
    notifyActivityChanged(saved.sessionId, saved.livePoll);
    res.status(201).json({ choices: saved.choices });
  } catch (err) {
    next(err);
  }
}

module.exports = submitResponseController;
