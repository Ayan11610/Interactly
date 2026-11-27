// File: server/controllers/slides/updateSlide.js
// Purpose: Saves a slide's title and text.
// Screens: IS-04 (Presentation Editor)

const updateSlide = require("../../services/slides/updateSlide");

// PATCH /api/presentations/:id/slides/:slideId { title?, content? } -> 200 { slides }
async function updateSlideController(req, res, next) {
  try {
    const slides = await updateSlide(req.user.id, req.params.id, req.params.slideId, req.body || {});
    res.json({ slides: slides });
  } catch (err) {
    next(err);
  }
}

module.exports = updateSlideController;
