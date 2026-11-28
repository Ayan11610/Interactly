// File: server/queries/sessionControls/saveSessionControl.js
// Purpose: SQL to save a session's control row: creates it the first time, then updates it.
// Screens: LC-01 (start / close / lock / show results / add time), CAS-02
// Diagram: class diagram (SessionControl.startActivity(), pauseActivity(), switchActivity(),
//          changeVisibility())

const db = require("../../config/db");

// fields = { activityStatus, timeLimit, startedAt, visibility }
async function saveSessionControl(sessionId, fields) {
  await db.query(
    `INSERT INTO session_controls (session_id, activity_status, time_limit, started_at, visibility)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (session_id)
     DO UPDATE SET activity_status = $2, time_limit = $3, started_at = $4, visibility = $5`,
    [sessionId, fields.activityStatus, fields.timeLimit, fields.startedAt, fields.visibility]
  );
}

module.exports = saveSessionControl;
