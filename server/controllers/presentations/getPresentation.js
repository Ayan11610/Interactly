// File: server/controllers/presentations/getPresentation.js
// Purpose: Sends one presentation with its slides.
// Screens: IS-04 (Presentation Editor), IS-05 (Edit Presentation Details)

const getPresentation = require("../../services/presentations/getPresentation");

// GET /api/presentations/:id -> 200 { presentation, slides }
async function getPresentationController(req, res, next) {
  try {
    const result = await getPresentation(req.user.id, req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

module.exports = getPresentationController;
