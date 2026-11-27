// File: server/controllers/presentations/updatePresentation.js
// Purpose: Saves a presentation's title and description.
// Screens: IS-05 (Edit Presentation Details)

const updatePresentation = require("../../services/presentations/updatePresentation");

// PATCH /api/presentations/:id { title?, description? } -> 200 { presentation }
async function updatePresentationController(req, res, next) {
  try {
    const presentation = await updatePresentation(req.user.id, req.params.id, req.body || {});
    res.json({ presentation: presentation });
  } catch (err) {
    next(err);
  }
}

module.exports = updatePresentationController;
