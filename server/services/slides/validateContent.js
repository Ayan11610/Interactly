// File: server/services/slides/validateContent.js
// Purpose: Checks the title and text sent for a slide. Only content slides have text;
//          activity and PDF page slides only have a title.
// Screens: IS-04 (Presentation Editor)
// Diagram: class diagram (Slide.validateContent())

const cleanText = require("../../utils/cleanText");

const maxTitleLength = 120;
const maxContentLength = 2000;

// Returns { title, content } ready to save. existing is the current slide when editing
// (fields left out keep their value), or null when adding. Throws 400 if invalid.
function validateContent(body, slideType, existing) {
  let title = null;
  let content = null;
  if (existing) {
    title = existing.title;
    content = existing.content;
  }

  if (body.title !== undefined) {
    title = cleanText(body.title, "Slide title", maxTitleLength);
  }
  if (body.content !== undefined && slideType === "content") {
    content = cleanText(body.content, "Slide text", maxContentLength);
  }

  return { title: title, content: content };
}

module.exports = validateContent;
