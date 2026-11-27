// File: frontend/services/activityService.js
// Purpose: Calls our backend's activity bank routes.
// Screens: IS-01 (Popular activities), IS-10, IS-11, IS-12, IS-23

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
