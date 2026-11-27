// File: server/queries/sessionParticipants/markEveryoneLeft.js
// Purpose: SQL run when a session ends: everyone still waiting, connected or away has left.
//          Removed (blocked) people stay removed.
// Screens: POP-07 (End session)
// Diagram: activity diagram (End Session & Stop Accepting Responses)

const db = require("../../config/db");

// Sets connection_status to "left" for everyone who is still in the session
async function markEveryoneLeft(sessionId) {
  await db.query(
    `UPDATE session_participants SET connection_status = 'left'
     WHERE session_id = $1 AND connection_status IN ('waiting', 'connected', 'away')`,
    [sessionId]
  );
}

module.exports = markEveryoneLeft;
