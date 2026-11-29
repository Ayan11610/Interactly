// File: frontend/services/apiRequest.js
// Purpose: Sends one request to our backend with plain fetch and the login token.
//          The presentation and activity services use it, so each of them stays short.
//          If an instructor's login is no longer accepted (401), they are logged out and sent
//          to the login page with "Your session timed out" (ERR-20).
// Screens: IS-01 to IS-05, IS-10 to IS-12, IS-22, IS-23, SM-01 to SM-25, ERR-20

import { supabase } from "./supabaseClient";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

// Logs out and opens the login page with the "timed out" note (instructor pages only)
async function sendToLogin() {
  if (window.location.pathname.startsWith("/instructor")) {
    await supabase.auth.signOut();
    window.location.href = "/login?expired=1";
  }
}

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
    // Status 0: no answer came back (offline, or the server is down)
    const unreachable = new Error("We couldn't reach the server. Check your connection and try again.");
    unreachable.status = 0;
    throw unreachable;
  }

  let body = {};
  try {
    body = await response.json();
  } catch (err) {
    body = {};
  }

  if (response.status === 401) {
    await sendToLogin();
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
