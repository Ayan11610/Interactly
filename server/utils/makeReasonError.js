// File: server/utils/makeReasonError.js
// Purpose: Makes an error with a status, a message and a short reason code (plus optional
//          details). The error handler sends { error, reason, details }, and the join page uses
//          the reason to pick its screen (e.g. "not_started" -> SM-21).
// Screens: SM-19 to SM-25

const makeError = require("./makeError");

// e.g. makeReasonError(409, "This session is full", "full", { limit: 50 })
function makeReasonError(status, message, reason, details) {
  const error = makeError(status, message);
  error.reason = reason;
  error.details = details || {};
  return error;
}

module.exports = makeReasonError;
