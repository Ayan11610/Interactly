// File: server/services/presentations/formatPresentation.js
// Purpose: Turns a presentations row (snake_case) into the camelCase object the frontend gets.
//          The Storage file path stays on the server; the frontend only learns hasPdf.
// Screens: IS-01 to IS-05

// Returns { id, title, description, hasPdf, slideCount, activityCount, createdAt, updatedAt }
function formatPresentation(row) {
  let slideCount = null;
  if (row.slide_count !== undefined) {
    slideCount = row.slide_count;
  }
  let activityCount = null;
  if (row.activity_count !== undefined) {
    activityCount = row.activity_count;
  }

  return {
    id: row.id,
    title: row.title,
    description: row.description,
    hasPdf: row.file_path !== null,
    slideCount: slideCount,
    activityCount: activityCount,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

module.exports = formatPresentation;
