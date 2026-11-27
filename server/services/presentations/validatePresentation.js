// File: server/services/presentations/validatePresentation.js
// Purpose: Checks the title and description sent for a presentation.
// Screens: IS-03 (Create Presentation), IS-05 (Edit Presentation Details)
// Diagram: class diagram (Presentation.validatePresentation()), sequence 5.5.6 (<<Invalid Content>>)

const cleanText = require("../../utils/cleanText");
const makeError = require("../../utils/makeError");

const maxTitleLength = 120;
const maxDescriptionLength = 500;

// Returns { title, description } ready to save. existing is the current row when editing
// (fields left out of the body keep their value), or null when creating. Throws 400 if invalid.
function validatePresentation(body, existing) {
  let title = null;
  let description = null;
  if (existing) {
    title = existing.title;
    description = existing.description;
  }

  // A new presentation always needs a title; an edit only checks it when it is sent
  if (body.title !== undefined) {
    title = cleanText(body.title, "Title", maxTitleLength);
  }
  if (!title) {
    throw makeError(400, "Please enter a title");
  }

  if (body.description !== undefined) {
    description = cleanText(body.description, "Description", maxDescriptionLength);
  }

  return { title: title, description: description };
}

module.exports = validatePresentation;
