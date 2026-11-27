// File: server/services/activities/validateActivity.js
// Purpose: Checks the name, type and tags sent for an activity.
// Screens: IS-12 (Create Activity, "Name it" and "Tags")
// Diagram: class diagram (Activity.validateActivity()), sequence 5.5.7

const activityTypes = require("../../config/activityTypes");
const cleanText = require("../../utils/cleanText");
const makeError = require("../../utils/makeError");

const maxTitleLength = 120;
const maxTags = 10;
const maxTagLength = 40;

// Checks the list of tags; returns them trimmed, without empty or repeated tags
function cleanTags(tags) {
  if (!Array.isArray(tags)) {
    throw makeError(400, "Tags must be a list");
  }
  const cleaned = [];
  for (const tag of tags) {
    const text = cleanText(tag, "Each tag", maxTagLength);
    if (text && !cleaned.includes(text)) {
      cleaned.push(text);
    }
  }
  if (cleaned.length > maxTags) {
    throw makeError(400, "An activity can have up to " + maxTags + " tags");
  }
  return cleaned;
}

// Returns { title, activityType, conceptTags } ready to save. existing is the current row
// when editing (fields left out keep their value), or null when creating. Throws 400 if invalid.
function validateActivity(body, existing) {
  let title = null;
  let activityType = null;
  let conceptTags = [];
  if (existing) {
    title = existing.title;
    activityType = existing.activity_type;
    conceptTags = existing.concept_tags;
  }

  if (body.title !== undefined) {
    title = cleanText(body.title, "Activity name", maxTitleLength);
  }
  if (!title) {
    throw makeError(400, "Please name the activity");
  }

  // The type is picked once, when the activity is created
  if (existing && body.activityType !== undefined && body.activityType !== activityType) {
    throw makeError(400, "The activity type cannot be changed");
  }
  if (!existing) {
    activityType = body.activityType;
    if (!activityTypes.includes(activityType)) {
      throw makeError(400, "Please pick a type: poll, true / false or quiz");
    }
  }

  if (body.conceptTags !== undefined) {
    conceptTags = cleanTags(body.conceptTags);
  }

  return { title: title, activityType: activityType, conceptTags: conceptTags };
}

module.exports = validateActivity;
