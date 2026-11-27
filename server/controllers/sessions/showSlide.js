// File: server/controllers/sessions/showSlide.js
// Purpose: Moves a running session to another slide. The projector and the instructor's
//          other pages are told, and so are the phones in the session.
// Screens: LC-01, LC-02, LC-03

const showSlide = require("../../services/sessions/showSlide");
const { notifySlideChanged } = require("../../sockets/sessions/notify");

// PATCH /api/sessions/:id/current-slide { slideId } -> 200 { session, slides, hasPdf, currentSlideId }
async function showSlideController(req, res, next) {
  try {
    const live = await showSlide(req.user.id, req.params.id, req.body);
    notifySlideChanged(live.session.id, live.currentSlideId);
    res.json(live);
  } catch (err) {
    next(err);
  }
}

module.exports = showSlideController;
