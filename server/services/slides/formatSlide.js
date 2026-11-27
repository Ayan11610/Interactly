// File: server/services/slides/formatSlide.js
// Purpose: Turns a slides row (snake_case) into the camelCase object the frontend gets.
// Screens: IS-04 (Presentation Editor)

// Returns { id, title, content, order, slideType, activityId, activity }
// activity is { title, activityType } for activity slides, otherwise null
function formatSlide(row) {
  let activity = null;
  if (row.activity_id !== null) {
    activity = { title: row.activity_title, activityType: row.activity_type };
  }

  return {
    id: row.id,
    title: row.title,
    content: row.content,
    order: row.slide_order,
    slideType: row.slide_type,
    activityId: row.activity_id,
    activity: activity,
  };
}

module.exports = formatSlide;
