// File: server/utils/makeError.js
// Purpose: Makes an error with an HTTP status code. The error handler sends it as
//          { error: message } with that status.
// Screens: none (shared helper)

// Returns a new Error that carries the given status code, e.g. makeError(404, "Not found")
function makeError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

module.exports = makeError;
