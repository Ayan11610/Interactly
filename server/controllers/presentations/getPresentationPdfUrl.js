// File: server/controllers/presentations/getPresentationPdfUrl.js
// Purpose: Sends a short-lived link to a presentation's PDF.
// Screens: IS-04 (Presentation Editor, PDF page slides)

const getPdfUrl = require("../../services/presentations/getPdfUrl");

// GET /api/presentations/:id/pdf-url -> 200 { url, expiresIn }
async function getPresentationPdfUrl(req, res, next) {
  try {
    const result = await getPdfUrl(req.user.id, req.params.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

module.exports = getPresentationPdfUrl;
