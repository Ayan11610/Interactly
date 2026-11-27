// File: server/services/join/formatLobbySession.js
// Purpose: The part of a session a participant may see: title, host, code, status and how
//          people get in. (Instructor-only fields such as the join link are left out.)
// Screens: SM-14 / SM-15 (lobby header), SM-17, SM-25

// Returns { id, title, hostName, sessionCode, status, endTime, namesRequired, waitingRoom }
function formatLobbySession(row) {
  let title = row.presentation_title;
  if (!title) {
    title = "Live session";
  }
  return {
    id: row.id,
    title: title,
    hostName: row.host_name,
    sessionCode: row.session_code,
    status: row.status,
    endTime: row.end_time,
    namesRequired: row.access_mode === "code_names",
    waitingRoom: row.requires_approval,
  };
}

module.exports = formatLobbySession;
