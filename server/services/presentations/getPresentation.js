// File: server/services/presentations/getPresentation.js
// Purpose: Loads one of the instructor's presentations together with its slides.
// Screens: IS-04 (Presentation Editor), IS-05 (Edit Presentation Details)
// Diagram: sequence 5.5.6 (getSlides() -> slideList)

const findOwnPresentation = require("./findOwnPresentation");
const formatPresentation = require("./formatPresentation");
const getSlides = require("../slides/getSlides");

// Returns { presentation, slides }, or throws 404
async function getPresentation(instructorId, idFromUrl) {
  const row = await findOwnPresentation(instructorId, idFromUrl);
  const slides = await getSlides(row.id);

  const presentation = formatPresentation(row);
  presentation.slideCount = slides.length;
  presentation.activityCount = 0;
  for (const slide of slides) {
    if (slide.slideType === "activity") {
      presentation.activityCount = presentation.activityCount + 1;
    }
  }
  return { presentation: presentation, slides: slides };
}

module.exports = getPresentation;
