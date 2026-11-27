// File: server/services/presentations/uploadPresentationPdf.js
// Purpose: Saves an uploaded PDF for a presentation in Supabase Storage and turns each
//          page into a slide (slide_type "pdf_page", content = page number). Uploading again
//          replaces the old PDF and its page slides; content and activity slides stay.
// Screens: IS-03 (Create Presentation, "Upload slides")

const supabase = require("../../config/supabase");
const storage = require("../../config/storage");
const updatePresentationFile = require("../../queries/presentations/updatePresentationFile");
const deletePdfSlides = require("../../queries/slides/deletePdfSlides");
const insertSlide = require("../../queries/slides/insertSlide");
const findSlidesByPresentation = require("../../queries/slides/findSlidesByPresentation");
const countPdfPages = require("../../utils/countPdfPages");
const makeError = require("../../utils/makeError");
const findOwnPresentation = require("./findOwnPresentation");
const getPresentation = require("./getPresentation");

// Checks the file and returns its number of pages, or throws 400
function checkPdf(fileBuffer) {
  if (!Buffer.isBuffer(fileBuffer) || fileBuffer.length === 0) {
    throw makeError(400, "Please choose a PDF file");
  }
  const pageCount = countPdfPages(fileBuffer);
  if (pageCount === 0) {
    throw makeError(400, "We could not read this file. Please upload a PDF");
  }
  if (pageCount > storage.maxPdfPages) {
    throw makeError(400, "PDFs can have up to " + storage.maxPdfPages + " pages");
  }
  return pageCount;
}

// Uploads the PDF, replaces the page slides and returns { presentation, slides }
async function uploadPresentationPdf(instructorId, idFromUrl, fileBuffer) {
  const presentation = await findOwnPresentation(instructorId, idFromUrl);
  const pageCount = checkPdf(fileBuffer);

  // One file per presentation; upsert replaces an earlier upload
  const filePath = instructorId + "/" + presentation.id + ".pdf";
  const { error } = await supabase.storage
    .from(storage.presentationBucket)
    .upload(filePath, fileBuffer, { contentType: "application/pdf", upsert: true });
  if (error) {
    throw new Error("PDF upload to Supabase Storage failed: " + error.message);
  }
  await updatePresentationFile(presentation.id, filePath);

  // Remove the old page slides, then add one slide per page after the remaining slides
  await deletePdfSlides(presentation.id);
  const remaining = await findSlidesByPresentation(presentation.id);
  let nextOrder = 1;
  if (remaining.length > 0) {
    nextOrder = remaining[remaining.length - 1].slide_order + 1;
  }
  for (let page = 1; page <= pageCount; page++) {
    await insertSlide(presentation.id, {
      title: "Page " + page,
      content: String(page),
      slideOrder: nextOrder,
      slideType: "pdf_page",
      activityId: null,
    });
    nextOrder = nextOrder + 1;
  }

  return getPresentation(instructorId, presentation.id);
}

module.exports = uploadPresentationPdf;
