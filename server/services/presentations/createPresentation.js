// File: server/services/presentations/createPresentation.js
// Purpose: Creates a blank presentation for the instructor. A PDF can be added right after
//          with uploadPresentationPdf (IS-03 "Upload slides").
// Screens: IS-03 (Create Presentation)
// Diagram: class diagram (Instructor.createPresentation(), Presentation.createPresentation()),
//          sequence 5.5.6 (validatePresentation() -> <<Content Saved>>)

const insertPresentation = require("../../queries/presentations/insertPresentation");
const validatePresentation = require("./validatePresentation");
const formatPresentation = require("./formatPresentation");

// Checks the body, saves the presentation and returns it (it has no slides yet)
async function createPresentation(instructorId, body) {
  const fields = validatePresentation(body, null);
  const row = await insertPresentation(instructorId, fields);
  const presentation = formatPresentation(row);
  presentation.slideCount = 0;
  presentation.activityCount = 0;
  return presentation;
}

module.exports = createPresentation;
