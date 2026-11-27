// File: server/middleware/errorHandler.js
// Purpose: Catches errors thrown in routes and sends one clear JSON error.
// Screens: none (project setup); SM-19 to SM-25 use "reason"

// Express knows this is an error handler because it takes four arguments
function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  let message = "Something went wrong on the server";

  // Only show our own error messages; hide unexpected internal details
  if (status < 500) {
    message = err.message;
  }

  // Some errors say why in a short code (e.g. "not_started") plus details, so the frontend
  // can pick the right screen (SM-19 to SM-25). Only our own errors (under 500) carry them.
  const body = { error: message };
  if (status < 500 && err.reason) {
    body.reason = err.reason;
    body.details = err.details || {};
  }

  console.error(err);
  res.status(status).json(body);
}

module.exports = errorHandler;
