// File: frontend/services/presentationService.js
// Purpose: Calls our backend's presentation routes (list, create, load, edit, delete, PDF upload).
// Screens: IS-01 to IS-05, IS-22, GEN-01

import { apiRequest } from "./apiRequest";

// Returns the instructor's presentations, most recently edited first
export async function fetchPresentations(token) {
  const body = await apiRequest("/api/presentations", { token: token });
  return body.presentations;
}

// Creates a blank presentation from { title, description } and returns it
export async function createPresentation(token, fields) {
  const body = await apiRequest("/api/presentations", { method: "POST", token: token, json: fields });
  return body.presentation;
}

// Returns { presentation, slides } for one presentation
export async function fetchPresentation(token, presentationId) {
  return apiRequest("/api/presentations/" + presentationId, { token: token });
}

// Saves { title, description } and returns the updated presentation
export async function updatePresentation(token, presentationId, fields) {
  const path = "/api/presentations/" + presentationId;
  const body = await apiRequest(path, { method: "PATCH", token: token, json: fields });
  return body.presentation;
}

// Deletes the presentation, its slides and its PDF
export async function deletePresentation(token, presentationId) {
  await apiRequest("/api/presentations/" + presentationId, { method: "DELETE", token: token });
}

// Uploads a PDF File; every page becomes a slide. Returns { presentation, slides }.
export async function uploadPresentationPdf(token, presentationId, file) {
  const path = "/api/presentations/" + presentationId + "/pdf";
  return apiRequest(path, { method: "PUT", token: token, file: file });
}

// Returns a signed link to the presentation's PDF that works for one hour
export async function fetchPdfUrl(token, presentationId) {
  const body = await apiRequest("/api/presentations/" + presentationId + "/pdf-url", { token: token });
  return body.url;
}
