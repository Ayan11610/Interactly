// File: frontend/services/liveService.js
// Purpose: Calls our backend's live control routes: load what the control panel and the
//          projector show, move the session to another slide, and start / close / add time
//          to the activity on screen.
// Screens: LC-01, LC-02, LC-03, CAS-02, POL-04, TF-04, QZ-04

import { apiRequest } from "./apiRequest";

// Returns { session, slides, hasPdf, currentSlideId, activityRun } for a session
export async function fetchLiveControl(token, sessionId) {
  return apiRequest("/api/sessions/" + sessionId + "/live", { token: token });
}

// Shows slideId on the projector. Returns the same object as fetchLiveControl.
export async function showSlide(token, sessionId, slideId) {
  const path = "/api/sessions/" + sessionId + "/current-slide";
  return apiRequest(path, { method: "PATCH", token: token, json: { slideId: slideId } });
}

// Runs one of the activity buttons: action is "start", "close" or "add-time".
// Returns the same object as fetchLiveControl.
export async function controlActivity(token, sessionId, action) {
  const path = "/api/sessions/" + sessionId + "/activity/" + action;
  return apiRequest(path, { method: "POST", token: token });
}
