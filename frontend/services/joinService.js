// File: frontend/services/joinService.js
// Purpose: Calls our backend's join routes: join a session with its code, and load the lobby.
//          A refused join throws an Error with .reason (e.g. "not_started") and .details.
// Screens: SM-13 (Join), SM-14 / SM-15 (lobby), SM-17, SM-19 to SM-25

import { apiRequest } from "./apiRequest";

// Joins with the 6-digit code; displayName is only used for guests. Returns { session, participant }.
export async function joinSession(token, code, displayName) {
  return apiRequest("/api/join", { method: "POST", token: token, json: { code: code, displayName: displayName } });
}

// Returns { session, participant, people: { names, connectedCount } } for a joined session
export async function fetchLobby(token, sessionId) {
  return apiRequest("/api/join/" + sessionId, { token: token });
}
