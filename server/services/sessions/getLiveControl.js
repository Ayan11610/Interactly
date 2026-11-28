// File: server/services/sessions/getLiveControl.js
// Purpose: Everything the live control panel and the projector need for one running session:
//          the session, its presentation's slides, whether the presentation has a PDF, the
//          slide on screen and, for an activity slide, its run (answers, timer, results).
//          Until the instructor moves, the first slide is on screen.
// Screens: LC-01 (Live Presentation Control Panel), LC-02 (Live Presentation Screen),
//          LC-03 (Presentation Navigation Panel)
// Diagram: sequence 5.5.8 (Presentation.getSlides(), LiveSession.monitorParticipation())

const findPresentationById = require("../../queries/presentations/findPresentationById");
const getSlides = require("../slides/getSlides");
const findOwnSession = require("./findOwnSession");
const formatSession = require("./formatSession");
const getHostRun = require("../liveActivities/getHostRun");
const makeQrSvg = require("../../utils/makeQrSvg");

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

// Returns { session, slides, hasPdf, currentSlideId, activityRun }, or throws 404.
// activityRun is the activity on screen (see getHostRun), or null for other slides.
async function getLiveControl(instructorId, idFromUrl) {
  const row = await findOwnSession(instructorId, idFromUrl);
  const session = formatSession(row);
  session.joinQr = await makeQrSvg(session.joinLink);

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

  const currentSlideId = pickCurrentSlide(row.current_slide_id, slides);
  const activityRun = await getHostRun({ ...row, current_slide_id: currentSlideId, instructor_id: instructorId });
  return {
    session: session,
    slides: slides,
    hasPdf: hasPdf,
    currentSlideId: currentSlideId,
    activityRun: activityRun,
  };
}

module.exports = getLiveControl;
