// File: server/controllers/slides/addSlide.js
// Purpose: Adds a content or activity slide at the end of a presentation.
// Screens: IS-04 (Presentation Editor, "Add slide")

const addSlide = require("../../services/slides/addSlide");

// POST /api/presentations/:id/slides { slideType, title?, content?, activityId? } -> 201 { slides }
async function addSlideController(req, res, next) {
  try {
    const slides = await addSlide(req.user.id, req.params.id, req.body || {});
    res.status(201).json({ slides: slides });
  } catch (err) {
    next(err);
  }
}

module.exports = addSlideController;
