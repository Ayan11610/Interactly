// File: server/services/presentations/getPdfUrl.js
// Purpose: Makes a short-lived signed link to a presentation's PDF, so the editor can show
//          its pages. The bucket is private, so the link stops working after an hour.
// Screens: IS-04 (Presentation Editor, PDF page slides)

const supabase = require("../../config/supabase");
const storage = require("../../config/storage");
const makeError = require("../../utils/makeError");
const findOwnPresentation = require("./findOwnPresentation");

// Returns { url, expiresIn } or throws 404 if the presentation has no PDF
async function getPdfUrl(instructorId, idFromUrl) {
  const presentation = await findOwnPresentation(instructorId, idFromUrl);
  if (!presentation.file_path) {
    throw makeError(404, "This presentation has no PDF");
  }

  const { data, error } = await supabase.storage
    .from(storage.presentationBucket)
    .createSignedUrl(presentation.file_path, storage.signedUrlSeconds);
  if (error) {
    throw new Error("Could not make a PDF link: " + error.message);
  }
  return { url: data.signedUrl, expiresIn: storage.signedUrlSeconds };
}

module.exports = getPdfUrl;
