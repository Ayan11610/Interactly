// File: server/controllers/slides/reorderSlide.js
// Purpose: Moves a slide to a new position.
// Screens: IS-04 (Presentation Editor)

const reorderSlide = require("../../services/slides/reorderSlide");

// PATCH /api/presentations/:id/slides/:slideId/order { newOrder } -> 200 { slides }
async function reorderSlideController(req, res, next) {
  try {
    const body = req.body || {};
    const slides = await reorderSlide(req.user.id, req.params.id, req.params.slideId, body.newOrder);
    res.json({ slides: slides });
  } catch (err) {
    next(err);
  }
}

module.exports = reorderSlideController;
