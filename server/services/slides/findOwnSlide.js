// File: server/services/slides/findOwnSlide.js
// Purpose: Finds one slide of a presentation from its URL id. The presentation is checked
//          to belong to the instructor first, so nobody can edit someone else's slides.
// Screens: IS-04 (Presentation Editor)

const findOwnPresentation = require("../presentations/findOwnPresentation");
const parseId = require("../../utils/parseId");
const makeError = require("../../utils/makeError");
const getSlides = require("./getSlides");

// Returns { presentation, slides, slide } (slides = all slides in order), or throws 404
async function findOwnSlide(instructorId, presentationIdFromUrl, slideIdFromUrl) {
  const presentation = await findOwnPresentation(instructorId, presentationIdFromUrl);
  const slideId = parseId(slideIdFromUrl, "Slide");
  const slides = await getSlides(presentation.id);

  let slide = null;
  for (const item of slides) {
    if (item.id === slideId) {
      slide = item;
    }
  }
  if (!slide) {
    throw makeError(404, "Slide not found");
  }
  return { presentation: presentation, slides: slides, slide: slide };
}

module.exports = findOwnSlide;
