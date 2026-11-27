// File: server/controllers/presentations/listPresentations.js
// Purpose: Sends the logged-in instructor's presentations.
// Screens: IS-01 (Presentation Dashboard), IS-02 (Presentation Library)

const getPresentations = require("../../services/presentations/getPresentations");

// GET /api/presentations -> 200 { presentations }
async function listPresentations(req, res, next) {
  try {
    const presentations = await getPresentations(req.user.id);
    res.json({ presentations: presentations });
  } catch (err) {
    next(err);
  }
}

module.exports = listPresentations;
