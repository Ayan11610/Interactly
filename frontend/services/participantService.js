// File: frontend/services/participantService.js
// Purpose: Calls our backend's participant routes for one session (list, admit, remove).
// Screens: SM-09 (Session Participants), LC-07, POP-09

import { apiRequest } from "./apiRequest";

// Returns { participants, activitiesRun }: everyone in the session, first to join first,
// and how many activities got answers (for "Answered 2/2")
export async function fetchParticipants(token, sessionId) {
  const body = await apiRequest("/api/sessions/" + sessionId + "/participants", { token: token });
  return { participants: body.participants, activitiesRun: body.activitiesRun };
}

// Lets one person in from the waiting room and returns them
export async function admitParticipant(token, sessionId, participantId) {
  const path = "/api/sessions/" + sessionId + "/participants/" + participantId + "/admit";
  const body = await apiRequest(path, { method: "POST", token: token });
  return body.participant;
}

// Removes one person; block = true stops them rejoining with this code
export async function removeParticipant(token, sessionId, participantId, block) {
  const path = "/api/sessions/" + sessionId + "/participants/" + participantId + "/remove";
  const body = await apiRequest(path, { method: "POST", token: token, json: { block: block } });
  return body.participant;
}
