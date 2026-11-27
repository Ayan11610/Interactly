// File: server/services/activities/formatActivity.js
// Purpose: Turns an activities row (snake_case) into the camelCase object the frontend gets.
// Screens: IS-10, IS-11, IS-12, IS-23

// Returns { id, title, activityType, status, conceptTags, usedIn, createdAt, updatedAt }
// plus instructions, duration and configuration when the row has them (one activity)
function formatActivity(row) {
  const activity = {
    id: row.id,
    title: row.title,
    activityType: row.activity_type,
    status: row.status,
    conceptTags: row.concept_tags,
    usedIn: row.used_in,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };

  if (row.configuration !== undefined) {
    activity.instructions = row.instructions;
    activity.duration = row.duration;
    activity.configuration = row.configuration;
  }
  return activity;
}

module.exports = formatActivity;
