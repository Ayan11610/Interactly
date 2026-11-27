// File: server/controllers/presentations/deletePresentation.js
// Purpose: Deletes a presentation, its slides and its PDF.
// Screens: IS-22 (Presentation Deletion Confirmation)

const deletePresentation = require("../../services/presentations/deletePresentation");

// DELETE /api/presentations/:id -> 204
async function deletePresentationController(req, res, next) {
  try {
    await deletePresentation(req.user.id, req.params.id);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}

module.exports = deletePresentationController;
