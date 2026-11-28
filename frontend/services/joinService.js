// File: frontend/services/joinService.js
// Purpose: Calls our backend's join routes: join a session with its code, load the lobby,
//          load the activity on screen, send an answer and load the recap.
//          A refused join throws an Error with .reason (e.g. "not_started") and .details.
// Screens: SM-13 (Join), SM-14 / SM-15 (lobby), SM-17, SM-19 to SM-25, CAS-02,
//          POL-05 to POL-08, TF-05 to TF-08, QZ-05 to QZ-08 (QZ-08 recap)

import { apiRequest } from "./apiRequest";

// Joins with the 6-digit code; displayName is only used for guests. Returns { session, participant }.
export async function joinSession(token, code, displayName) {
  return apiRequest("/api/join", { method: "POST", token: token, json: { code: code, displayName: displayName } });
}

// Returns { session, participant, people: { names, connectedCount } } for a joined session
export async function fetchLobby(token, sessionId) {
  return apiRequest("/api/join/" + sessionId, { token: token });
}

// Returns { activity, control, myAnswer, results, serverNow } (activity is null when none is open)
export async function fetchMyActivity(token, sessionId) {
  return apiRequest("/api/join/" + sessionId + "/activity", { token: token });
}

// Sends the picked option numbers, e.g. [1]
export async function submitAnswer(token, sessionId, choices) {
  const path = "/api/join/" + sessionId + "/responses";
  return apiRequest(path, { method: "POST", token: token, json: { choices: choices } });
}

// Returns the participant's recap of the session (score, rank, stickers, answers, around you)
export async function fetchRecap(token, sessionId) {
  return apiRequest("/api/join/" + sessionId + "/recap", { token: token });
}
