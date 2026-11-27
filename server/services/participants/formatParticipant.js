// File: server/services/participants/formatParticipant.js
// Purpose: Turns a session_participants row into the camelCase object the frontend gets.
// Screens: SM-09 (Session Participants)

// Returns { id, displayName, isGuest, connectionStatus, joinedAt }
function formatParticipant(row) {
  return {
    id: row.id,
    displayName: row.display_name,
    isGuest: row.is_guest,
    connectionStatus: row.connection_status,
    joinedAt: row.joined_at,
  };
}

module.exports = formatParticipant;
