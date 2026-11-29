// File: server/services/participants/formatParticipant.js
// Purpose: Turns a session_participants row into the camelCase object the frontend gets.
// Screens: SM-09 (Session Participants)

// Returns { id, displayName, isGuest, connectionStatus, joinedAt }, plus answeredCount when
// the row has it (the list query adds it; admit / remove rows do not)
function formatParticipant(row) {
  const participant = {
    id: row.id,
    displayName: row.display_name,
    isGuest: row.is_guest,
    connectionStatus: row.connection_status,
    joinedAt: row.joined_at,
  };
  if (row.answered_count !== undefined) {
    participant.answeredCount = Number(row.answered_count);
  }
  return participant;
}

module.exports = formatParticipant;
