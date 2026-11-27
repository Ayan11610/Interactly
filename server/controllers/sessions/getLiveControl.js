// File: server/controllers/sessions/getLiveControl.js
// Purpose: Sends what the live control panel and the projector show for one session.
// Screens: LC-01, LC-02, LC-03

const getLiveControl = require("../../services/sessions/getLiveControl");

// GET /api/sessions/:id/live -> 200 { session, slides, hasPdf, currentSlideId }
async function getLiveControlController(req, res, next) {
  try {
    const live = await getLiveControl(req.user.id, req.params.id);
    res.json(live);
  } catch (err) {
    next(err);
  }
}

module.exports = getLiveControlController;
