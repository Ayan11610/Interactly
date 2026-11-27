// File: frontend/services/liveService.js
// Purpose: Calls our backend's live control routes: load what the control panel and the
//          projector show, and move the session to another slide.
// Screens: LC-01, LC-02, LC-03

import { apiRequest } from "./apiRequest";

// Returns { session, slides, hasPdf, currentSlideId } for a session
export async function fetchLiveControl(token, sessionId) {
  return apiRequest("/api/sessions/" + sessionId + "/live", { token: token });
}

// Shows slideId on the projector. Returns the same object as fetchLiveControl.
export async function showSlide(token, sessionId, slideId) {
  const path = "/api/sessions/" + sessionId + "/current-slide";
  return apiRequest(path, { method: "PATCH", token: token, json: { slideId: slideId } });
}
