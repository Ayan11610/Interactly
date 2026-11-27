// File: server/controllers/presentations/uploadPresentationPdf.js
// Purpose: Receives a PDF (the raw request body) and turns its pages into slides.
// Screens: IS-03 (Create Presentation, "Upload slides")

const uploadPresentationPdf = require("../../services/presentations/uploadPresentationPdf");

// PUT /api/presentations/:id/pdf (Content-Type: application/pdf) -> 200 { presentation, slides }
async function uploadPresentationPdfController(req, res, next) {
  try {
    const result = await uploadPresentationPdf(req.user.id, req.params.id, req.body);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

module.exports = uploadPresentationPdfController;
