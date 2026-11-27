// File: frontend/services/apiRequest.js
// Purpose: Sends one request to our backend with plain fetch and the login token.
//          The presentation and activity services use it, so each of them stays short.
// Screens: IS-01 to IS-05, IS-10 to IS-12, IS-22, IS-23, SM-01 to SM-25

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

// Sends the request and returns the JSON body (or {} for 204 No Content).
// options: { method, token, json, file } - json is sent as JSON, file (a PDF) as the raw body.
// Throws an Error with a readable message when the server can't be reached or refuses.
export async function apiRequest(path, options) {
  const request = {
    method: options.method || "GET",
    headers: { Authorization: "Bearer " + options.token },
  };
  if (options.json !== undefined) {
    request.headers["Content-Type"] = "application/json";
    request.body = JSON.stringify(options.json);
  }
  if (options.file !== undefined) {
    request.headers["Content-Type"] = "application/pdf";
    request.body = options.file;
  }

  let response;
  try {
    response = await fetch(apiUrl + path, request);
  } catch (err) {
    throw new Error("We couldn't reach the server. Check your connection and try again.");
  }

  let body = {};
  try {
    body = await response.json();
  } catch (err) {
    body = {};
  }

  if (!response.ok) {
    let message = body.error || "Something went wrong. Please try again.";
    if (response.status === 413) {
      message = "This file is too big. PDFs can be up to 50 MB.";
    }
    const error = new Error(message);
    error.status = response.status;
    // Join errors say why ("not_started", "full", ...) so the page can pick its screen
    error.reason = body.reason || "";
    error.details = body.details || {};
    throw error;
  }
  return body;
}
