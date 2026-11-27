// File: frontend/services/slideService.js
// Purpose: Calls our backend's slide routes. Every call returns the presentation's
//          full slide list in order, so the editor can simply replace its list.
// Screens: IS-04 (Presentation Editor)

import { apiRequest } from "./apiRequest";

// Builds the URL of one presentation's slides, or of one slide
function slidesPath(presentationId, slideId) {
  let path = "/api/presentations/" + presentationId + "/slides";
  if (slideId) {
    path = path + "/" + slideId;
  }
  return path;
}

// Adds { slideType: "content" | "activity", title?, content?, activityId? } at the end
export async function addSlide(token, presentationId, fields) {
  const body = await apiRequest(slidesPath(presentationId), { method: "POST", token: token, json: fields });
  return body.slides;
}

// Saves { title?, content? } for one slide
export async function updateSlide(token, presentationId, slideId, fields) {
  const path = slidesPath(presentationId, slideId);
  const body = await apiRequest(path, { method: "PATCH", token: token, json: fields });
  return body.slides;
}

// Moves one slide to newOrder (1 = first)
export async function reorderSlide(token, presentationId, slideId, newOrder) {
  const path = slidesPath(presentationId, slideId) + "/order";
  const body = await apiRequest(path, { method: "PATCH", token: token, json: { newOrder: newOrder } });
  return body.slides;
}

// Deletes one slide
export async function deleteSlide(token, presentationId, slideId) {
  const path = slidesPath(presentationId, slideId);
  const body = await apiRequest(path, { method: "DELETE", token: token });
  return body.slides;
}
