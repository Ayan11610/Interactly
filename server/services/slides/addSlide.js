// File: server/services/slides/addSlide.js
// Purpose: Adds a slide at the end of a presentation. A content slide has a title and text;
//          an activity slide links to an activity from the instructor's own activity bank.
//          PDF page slides are only made by the PDF upload.
// Screens: IS-04 (Presentation Editor, "Add slide")

const findOwnPresentation = require("../presentations/findOwnPresentation");
const findActivityById = require("../../queries/activities/findActivityById");
const insertSlide = require("../../queries/slides/insertSlide");
const findSlidesByPresentation = require("../../queries/slides/findSlidesByPresentation");
const touchPresentation = require("../../queries/presentations/touchPresentation");
const makeError = require("../../utils/makeError");
const validateContent = require("./validateContent");
const getSlides = require("./getSlides");

// Checks that activityId is one of the instructor's activities and returns its id
async function checkActivity(instructorId, activityId) {
  if (!Number.isInteger(activityId)) {
    throw makeError(400, "Please choose an activity");
  }
  const activity = await findActivityById(activityId, instructorId);
  if (!activity) {
    throw makeError(400, "Please choose an activity from your activity bank");
  }
  return activity.id;
}

// body: { slideType: "content" | "activity", title?, content?, activityId? }
// Returns all the presentation's slides after adding the new one
async function addSlide(instructorId, presentationIdFromUrl, body) {
  const presentation = await findOwnPresentation(instructorId, presentationIdFromUrl);

  if (body.slideType !== "content" && body.slideType !== "activity") {
    throw makeError(400, "Slide type must be content or activity");
  }
  const fields = validateContent(body, body.slideType, null);

  let activityId = null;
  if (body.slideType === "activity") {
    activityId = await checkActivity(instructorId, body.activityId);
  }

  // The new slide goes after the last one (its saved position, which may have gaps)
  const rows = await findSlidesByPresentation(presentation.id);
  let slideOrder = 1;
  if (rows.length > 0) {
    slideOrder = rows[rows.length - 1].slide_order + 1;
  }

  await insertSlide(presentation.id, {
    title: fields.title,
    content: fields.content,
    slideOrder: slideOrder,
    slideType: body.slideType,
    activityId: activityId,
  });
  await touchPresentation(presentation.id);
  return getSlides(presentation.id);
}

module.exports = addSlide;
