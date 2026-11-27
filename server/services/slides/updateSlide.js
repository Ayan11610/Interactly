// File: server/services/slides/updateSlide.js
// Purpose: Saves a new title and/or text for one slide of the instructor's presentation.
// Screens: IS-04 (Presentation Editor)
// Diagram: class diagram (Slide.changeTitle(title), Slide.updateContent(content))

const updateSlideById = require("../../queries/slides/updateSlideById");
const touchPresentation = require("../../queries/presentations/touchPresentation");
const validateContent = require("./validateContent");
const findOwnSlide = require("./findOwnSlide");
const getSlides = require("./getSlides");

// body: { title?, content? }. Returns all the presentation's slides after the change.
async function updateSlide(instructorId, presentationIdFromUrl, slideIdFromUrl, body) {
  const found = await findOwnSlide(instructorId, presentationIdFromUrl, slideIdFromUrl);
  const fields = validateContent(body, found.slide.slideType, found.slide);

  await updateSlideById(found.slide.id, fields);
  await touchPresentation(found.presentation.id);
  return getSlides(found.presentation.id);
}

module.exports = updateSlide;
