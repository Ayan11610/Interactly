// File: server/utils/cleanText.js
// Purpose: Checks one text field from a request body: it must be text and not too long.
// Screens: none (shared helper)

const makeError = require("./makeError");

// Returns the trimmed text, or null when it is empty. Throws a 400 error if the value
// is not text or is longer than maxLength. label is the field name shown in the message.
function cleanText(value, label, maxLength) {
  if (value === null) {
    return null;
  }
  if (typeof value !== "string") {
    throw makeError(400, label + " must be text");
  }
  const trimmed = value.trim();
  if (trimmed.length > maxLength) {
    throw makeError(400, label + " must be " + maxLength + " characters or fewer");
  }
  if (trimmed === "") {
    return null;
  }
  return trimmed;
}

module.exports = cleanText;
