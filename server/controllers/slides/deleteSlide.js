// File: server/controllers/slides/deleteSlide.js
// Purpose: Deletes one slide from a presentation.
// Screens: IS-04 (Presentation Editor)

const deleteSlide = require("../../services/slides/deleteSlide");

// DELETE /api/presentations/:id/slides/:slideId -> 200 { slides } (the slides that are left)
async function deleteSlideController(req, res, next) {
  try {
    const slides = await deleteSlide(req.user.id, req.params.id, req.params.slideId);
    res.json({ slides: slides });
  } catch (err) {
    next(err);
  }
}

module.exports = deleteSlideController;
