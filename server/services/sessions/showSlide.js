// File: server/services/sessions/showSlide.js
// Purpose: Moves a running session to another slide (Previous, Next, or a slide picked from
//          the list). The slide must belong to the session's presentation, and the session
//          must be live or paused. Any activity that was running stops.
// Screens: LC-01 (Live Presentation Control Panel), LC-03 (Presentation Navigation Panel)
// Diagram: class diagram (LiveSession.currentSlideId, LiveSession.synchronizeSession(),
//          SessionControl.switchActivity())

const updateCurrentSlide = require("../../queries/liveSessions/updateCurrentSlide");
const saveSessionControl = require("../../queries/sessionControls/saveSessionControl");
const makeError = require("../../utils/makeError");
const getLiveControl = require("./getLiveControl");

// body is { slideId }. Returns the same object as getLiveControl, now on the new slide.
async function showSlide(instructorId, idFromUrl, body) {
  const live = await getLiveControl(instructorId, idFromUrl);
  let slideId = null;
  if (body) {
    slideId = body.slideId;
  }

  let found = false;
  for (const slide of live.slides) {
    if (slide.id === slideId) {
      found = true;
    }
  }
  if (!found) {
    throw makeError(400, "Please choose a slide from this presentation");
  }

  const changed = await updateCurrentSlide(live.session.id, slideId);
  if (!changed) {
    throw makeError(400, "Only a live or paused session can change slide");
  }
  // Moving on stops any running activity (SessionControl.switchActivity())
  await saveSessionControl(live.session.id, { activityStatus: "idle", timeLimit: null, startedAt: null, visibility: true });
  return getLiveControl(instructorId, idFromUrl);
}

module.exports = showSlide;
