// File: server/services/slides/getSlides.js
// Purpose: Loads a presentation's slides in order, ready to send to the frontend.
// Screens: IS-04 (Presentation Editor)
// Diagram: class diagram (Presentation.getSlides(): List<Slide>), sequence 5.5.6

const findSlidesByPresentation = require("../../queries/slides/findSlidesByPresentation");
const formatSlide = require("./formatSlide");

// Returns the formatted slides of the presentation, first slide first
async function getSlides(presentationId) {
  const rows = await findSlidesByPresentation(presentationId);
  const slides = [];
  for (const row of rows) {
    slides.push(formatSlide(row));
  }
  return slides;
}

module.exports = getSlides;
