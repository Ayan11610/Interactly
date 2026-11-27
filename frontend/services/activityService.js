// File: frontend/services/activityService.js
// Purpose: Calls our backend's activity bank and activity editor routes.
// Screens: IS-01 (Popular activities), IS-10, IS-11, IS-12, IS-23, POL-01 to 03, TF-01 to 03, QZ-01 to 03

import { apiRequest } from "./apiRequest";

// Returns the instructor's activities, newest first. type ("poll", "true_false", "quiz")
// is optional; without it every type is returned.
export async function fetchActivities(token, type) {
  let path = "/api/activities";
  if (type) {
    path = path + "?type=" + encodeURIComponent(type);
  }
  const body = await apiRequest(path, { token: token });
  return body.activities;
}

// Creates an activity from { title, activityType, conceptTags } and returns it
export async function createActivity(token, fields) {
  const body = await apiRequest("/api/activities", { method: "POST", token: token, json: fields });
  return body.activity;
}

// Deletes the activity; it is removed from every presentation that used it
export async function deleteActivity(token, activityId) {
  await apiRequest("/api/activities/" + activityId, { method: "DELETE", token: token });
}

// Returns one activity with its question, options, timer and settings
export async function fetchActivity(token, activityId) {
  const body = await apiRequest("/api/activities/" + activityId, { token: token });
  return body.activity;
}

// Saves { question, options, duration, settings } from the activity editor; returns the activity
export async function saveActivityContent(token, activityId, content) {
  const path = "/api/activities/" + activityId + "/content";
  const body = await apiRequest(path, { method: "PUT", token: token, json: content });
  return body.activity;
}
