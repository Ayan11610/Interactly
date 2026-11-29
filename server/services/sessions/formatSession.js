// File: server/services/sessions/formatSession.js
// Purpose: Turns a live_sessions row (snake_case) into the camelCase object the frontend gets.
//          A session is shown by its presentation's title; if that presentation was deleted,
//          the title is "Deleted presentation".
// Screens: SM-01 to SM-08, LC-01, LC-02

const env = require("../../config/env");

// Returns { id, title, presentationId, sessionCode, joinLink, status, startTime, endTime,
//           currentSlideId, accessMode, requiresApproval, participantCount, connectedCount,
//           waitingCount, createdAt }
function formatSession(row) {
  let title = row.presentation_title;
  if (!title) {
    title = "Deleted presentation";
  }

  return {
    id: row.id,
    title: title,
    presentationId: row.presentation_id,
    sessionCode: row.session_code,
    // Built from the current CLIENT_URL (not the saved join_link), so sessions made on one
    // address (e.g. localhost) still get a working link and QR code after deploying
    joinLink: env.clientUrl + "/join?code=" + row.session_code,
    status: row.status,
    startTime: row.start_time,
    endTime: row.end_time,
    currentSlideId: row.current_slide_id,
    accessMode: row.access_mode,
    requiresApproval: row.requires_approval,
    participantCount: row.participant_count,
    connectedCount: row.connected_count,
    waitingCount: row.waiting_count,
    createdAt: row.created_at,
  };
}

module.exports = formatSession;
