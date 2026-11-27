// File: server/controllers/presentations/createPresentation.js
// Purpose: Creates a blank presentation for the logged-in instructor.
// Screens: IS-03 (Create Presentation)

const createPresentation = require("../../services/presentations/createPresentation");

// POST /api/presentations { title, description? } -> 201 { presentation }
async function createPresentationController(req, res, next) {
  try {
    const presentation = await createPresentation(req.user.id, req.body || {});
    res.status(201).json({ presentation: presentation });
  } catch (err) {
    next(err);
  }
}

module.exports = createPresentationController;
