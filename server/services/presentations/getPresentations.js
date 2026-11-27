// File: server/services/presentations/getPresentations.js
// Purpose: Lists the logged-in instructor's presentations for the dashboard and library.
// Screens: IS-01 (Presentation Dashboard), IS-02 (Presentation Library)

const findPresentationsByInstructor = require("../../queries/presentations/findPresentationsByInstructor");
const formatPresentation = require("./formatPresentation");

// Returns the formatted presentations, most recently edited first
async function getPresentations(instructorId) {
  const rows = await findPresentationsByInstructor(instructorId);
  const presentations = [];
  for (const row of rows) {
    presentations.push(formatPresentation(row));
  }
  return presentations;
}

module.exports = getPresentations;
