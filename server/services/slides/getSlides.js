// File: server/services/slides/getSlides.js
// Purpose: Loads a presentation's slides in order, ready to send to the frontend.
//          Deleting a slide (or an activity, which deletes its slides) leaves gaps in the
//          saved positions, so each slide's "order" is its place in the list: 1, 2, 3, ...
// Screens: IS-04 (Presentation Editor)
// Diagram: class diagram (Presentation.getSlides(): List<Slide>), sequence 5.5.6

const findSlidesByPresentation = require("../../queries/slides/findSlidesByPresentation");
const formatSlide = require("./formatSlide");

// Returns the formatted slides of the presentation, first slide first
async function getSlides(presentationId) {
  const rows = await findSlidesByPresentation(presentationId);
  const slides = [];
  for (let index = 0; index < rows.length; index++) {
    const slide = formatSlide(rows[index]);
    slide.order = index + 1;
    slides.push(slide);
  }
  return slides;
}

module.exports = getSlides;
