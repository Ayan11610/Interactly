// File: server/utils/parseId.js
// Purpose: Turns an id from the URL (e.g. /api/presentations/12) into a number.
// Screens: none (shared helper)

const makeError = require("./makeError");

// Returns the id as a whole number. Anything else (e.g. "abc" or "-1") gives a 404,
// because no row can have that id.
function parseId(value, label) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw makeError(404, label + " not found");
  }
  return id;
}

module.exports = parseId;
