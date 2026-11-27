// File: server/services/presentations/updatePresentation.js
// Purpose: Saves a new title and/or description for one of the instructor's presentations.
// Screens: IS-05 (Edit Presentation Details)
// Diagram: class diagram (Presentation.updatePresentation(title)), sequence 5.5.6

const updatePresentationById = require("../../queries/presentations/updatePresentationById");
const findOwnPresentation = require("./findOwnPresentation");
const validatePresentation = require("./validatePresentation");
const formatPresentation = require("./formatPresentation");

// Returns the updated presentation, or throws 404 / 400
async function updatePresentation(instructorId, idFromUrl, body) {
  const existing = await findOwnPresentation(instructorId, idFromUrl);
  const fields = validatePresentation(body, existing);
  const row = await updatePresentationById(existing.id, fields);
  return formatPresentation(row);
}

module.exports = updatePresentation;
