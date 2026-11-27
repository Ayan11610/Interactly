// File: server/services/slides/deleteSlide.js
// Purpose: Deletes one slide from the instructor's presentation. The linked activity
//          (if any) stays in the activity bank.
// Screens: IS-04 (Presentation Editor)
// Diagram: class diagram (Slide.deleteSlide())

const deleteSlideById = require("../../queries/slides/deleteSlideById");
const touchPresentation = require("../../queries/presentations/touchPresentation");
const findOwnSlide = require("./findOwnSlide");
const getSlides = require("./getSlides");

// Returns the remaining slides
async function deleteSlide(instructorId, presentationIdFromUrl, slideIdFromUrl) {
  const found = await findOwnSlide(instructorId, presentationIdFromUrl, slideIdFromUrl);
  await deleteSlideById(found.slide.id);
  await touchPresentation(found.presentation.id);
  return getSlides(found.presentation.id);
}

module.exports = deleteSlide;
