// File: server/services/liveActivities/findRunningActivity.js
// Purpose: Finds the activity of a session's current slide (the slide on the projector) and
//          the session's control row. The running activity is never stored separately: it is
//          always the one on the current slide.
// Screens: LC-01, LC-02, POL-04 to POL-08, TF-04 to TF-08, QZ-04 to QZ-08
// Diagram: ERD (LiveSession Shows Slide, Slide Links To Activity, LiveSession 1 - 1 SessionControl)

const findSlidesByPresentation = require("../../queries/slides/findSlidesByPresentation");
const findActivityById = require("../../queries/activities/findActivityById");
const findControlBySession = require("../../queries/sessionControls/findControlBySession");

// session needs { id, presentation_id, current_slide_id, instructor_id }.
// Returns { activity, control } (control may be null), or null when the slide is not an activity.
async function findRunningActivity(session) {
  if (session.presentation_id === null) {
    return null;
  }
  const slides = await findSlidesByPresentation(session.presentation_id);
  if (slides.length === 0) {
    return null;
  }

  // Until the host moves, the first slide is on screen
  let slide = slides[0];
  for (const row of slides) {
    if (row.id === session.current_slide_id) {
      slide = row;
    }
  }
  if (slide.slide_type !== "activity") {
    return null;
  }

  const activity = await findActivityById(slide.activity_id, session.instructor_id);
  if (!activity) {
    return null;
  }
  const control = await findControlBySession(session.id);
  return { activity: activity, control: control };
}

module.exports = findRunningActivity;
