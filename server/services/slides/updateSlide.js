// File: server/services/slides/updateSlide.js
// Purpose: Saves a new title and/or text for one slide of the instructor's presentation.
//          Only the fields that were sent are written, so two saves of different fields
//          (e.g. leaving the title box and then the text box) never undo each other.
// Screens: IS-04 (Presentation Editor)
// Diagram: class diagram (Slide.changeTitle(title), Slide.updateContent(content))

const updateSlideTitle = require("../../queries/slides/updateSlideTitle");
const updateSlideContent = require("../../queries/slides/updateSlideContent");
const touchPresentation = require("../../queries/presentations/touchPresentation");
const validateContent = require("./validateContent");
const findOwnSlide = require("./findOwnSlide");
const getSlides = require("./getSlides");

// body: { title?, content? }. Returns all the presentation's slides after the change.
async function updateSlide(instructorId, presentationIdFromUrl, slideIdFromUrl, body) {
  const found = await findOwnSlide(instructorId, presentationIdFromUrl, slideIdFromUrl);
  const slide = found.slide;
  const fields = validateContent(body, slide.slideType, slide);

  if (body.title !== undefined) {
    await updateSlideTitle(slide.id, fields.title);
  }
  // Only text slides have text (validateContent ignores it for the other types)
  if (body.content !== undefined && slide.slideType === "content") {
    await updateSlideContent(slide.id, fields.content);
  }

  await touchPresentation(found.presentation.id);
  return getSlides(found.presentation.id);
}

module.exports = updateSlide;
