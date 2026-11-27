// File: server/services/presentations/findOwnPresentation.js
// Purpose: Loads a presentation from a URL id and makes sure it belongs to the instructor.
//          Someone else's presentation gives the same 404 as a missing one.
// Screens: IS-04, IS-05, IS-22

const findPresentationById = require("../../queries/presentations/findPresentationById");
const parseId = require("../../utils/parseId");
const makeError = require("../../utils/makeError");

// Returns the presentation row, or throws 404
async function findOwnPresentation(instructorId, idFromUrl) {
  const presentationId = parseId(idFromUrl, "Presentation");
  const presentation = await findPresentationById(presentationId, instructorId);
  if (!presentation) {
    throw makeError(404, "Presentation not found");
  }
  return presentation;
}

module.exports = findOwnPresentation;
