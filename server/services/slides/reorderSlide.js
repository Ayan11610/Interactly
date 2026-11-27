// File: server/services/slides/reorderSlide.js
// Purpose: Moves one slide to a new position and numbers all slides 1, 2, 3, ... again.
// Screens: IS-04 (Presentation Editor, moving slides up and down)
// Diagram: class diagram (Slide.reorderSlide(newOrder))

const updateSlideOrder = require("../../queries/slides/updateSlideOrder");
const touchPresentation = require("../../queries/presentations/touchPresentation");
const makeError = require("../../utils/makeError");
const findOwnSlide = require("./findOwnSlide");
const getSlides = require("./getSlides");

// newOrder is the slide's new position (1 = first). Returns all slides in the new order.
async function reorderSlide(instructorId, presentationIdFromUrl, slideIdFromUrl, newOrder) {
  const found = await findOwnSlide(instructorId, presentationIdFromUrl, slideIdFromUrl);
  const slides = found.slides;

  if (!Number.isInteger(newOrder) || newOrder < 1 || newOrder > slides.length) {
    throw makeError(400, "New position must be between 1 and " + slides.length);
  }

  // Take the slide out of the list and put it back at its new position
  const others = [];
  for (const slide of slides) {
    if (slide.id !== found.slide.id) {
      others.push(slide);
    }
  }
  others.splice(newOrder - 1, 0, found.slide);

  // Save the position of every slide whose number changed
  for (let index = 0; index < others.length; index++) {
    if (others[index].order !== index + 1) {
      await updateSlideOrder(others[index].id, index + 1);
    }
  }
  await touchPresentation(found.presentation.id);
  return getSlides(found.presentation.id);
}

module.exports = reorderSlide;
