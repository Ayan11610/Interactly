// File: server/services/presentations/deletePresentation.js
// Purpose: Deletes one of the instructor's presentations, its slides and its PDF file.
//          The activities stay in the activity bank. Past session reports are not touched.
// Screens: IS-22 (Presentation Deletion Confirmation)
// Diagram: class diagram (Presentation.deletePresentation())

const supabase = require("../../config/supabase");
const storage = require("../../config/storage");
const deletePresentationById = require("../../queries/presentations/deletePresentationById");
const findOwnPresentation = require("./findOwnPresentation");

// Removes the PDF from Storage (if any), then the presentation row; throws 404 if not found
async function deletePresentation(instructorId, idFromUrl) {
  const presentation = await findOwnPresentation(instructorId, idFromUrl);

  if (presentation.file_path) {
    const { error } = await supabase.storage
      .from(storage.presentationBucket)
      .remove([presentation.file_path]);
    if (error) {
      throw new Error("Could not delete the PDF from Supabase Storage: " + error.message);
    }
  }

  await deletePresentationById(presentation.id);
}

module.exports = deletePresentation;
