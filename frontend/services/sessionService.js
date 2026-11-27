// File: frontend/services/sessionService.js
// Purpose: Calls our backend's session routes (list, create, load, edit).
// Screens: SM-01 to SM-07, GEN-01

import { apiRequest } from "./apiRequest";

// Returns the instructor's sessions, newest start time first
export async function fetchSessions(token) {
  const body = await apiRequest("/api/sessions", { token: token });
  return body.sessions;
}

// Creates a session from { presentationId, startTime, accessMode, requiresApproval }
export async function createSession(token, fields) {
  const body = await apiRequest("/api/sessions", { method: "POST", token: token, json: fields });
  return body.session;
}

// Returns one session
export async function fetchSession(token, sessionId) {
  const body = await apiRequest("/api/sessions/" + sessionId, { token: token });
  return body.session;
}

// Saves changes to a session that has not started yet
export async function updateSession(token, sessionId, fields) {
  const body = await apiRequest("/api/sessions/" + sessionId, { method: "PATCH", token: token, json: fields });
  return body.session;
}

// Moves a session on: action is "start", "pause", "resume" or "end". Returns the updated session.
export async function changeSessionStatus(token, sessionId, action) {
  const path = "/api/sessions/" + sessionId + "/" + action;
  const body = await apiRequest(path, { method: "POST", token: token });
  return body.session;
}
