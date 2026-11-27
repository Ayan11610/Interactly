// File: server/services/sessions/getLiveControl.js
// Purpose: Everything the live control panel and the projector need for one running session:
//          the session, its presentation's slides, whether the presentation has a PDF, and
//          the slide on screen. Until the instructor moves, the first slide is on screen.
// Screens: LC-01 (Live Presentation Control Panel), LC-02 (Live Presentation Screen),
//          LC-03 (Presentation Navigation Panel)
// Diagram: sequence 5.5.8 (Presentation.getSlides(), LiveSession.monitorParticipation())

const findPresentationById = require("../../queries/presentations/findPresentationById");
const getSlides = require("../slides/getSlides");
const findOwnSession = require("./findOwnSession");
const formatSession = require("./formatSession");

// Returns the id of the slide on screen: the saved one if it still exists, else the first
function pickCurrentSlide(savedSlideId, slides) {
  for (const slide of slides) {
    if (slide.id === savedSlideId) {
      return slide.id;
    }
  }
  if (slides.length > 0) {
    return slides[0].id;
  }
  return null;
}

// Returns { session, slides, hasPdf, currentSlideId }, or throws 404
async function getLiveControl(instructorId, idFromUrl) {
  const row = await findOwnSession(instructorId, idFromUrl);
  const session = formatSession(row);

  // A deleted presentation leaves the session with no slides
  let slides = [];
  let hasPdf = false;
  if (row.presentation_id !== null) {
    const presentation = await findPresentationById(row.presentation_id, instructorId);
    if (presentation) {
      slides = await getSlides(presentation.id);
      hasPdf = presentation.file_path !== null;
    }
  }

  return {
    session: session,
    slides: slides,
    hasPdf: hasPdf,
    currentSlideId: pickCurrentSlide(row.current_slide_id, slides),
  };
}

module.exports = getLiveControl;
