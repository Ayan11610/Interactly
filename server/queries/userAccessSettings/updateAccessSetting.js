// File: server/queries/userAccessSettings/updateAccessSetting.js
// Purpose: SQL to save how people may join a session (access mode and waiting room).
// Screens: SM-03 (Edit Session Details)
// Diagram: class diagram (UserAccessSetting.configureAccess(mode), setApprovalRequired(required))

const db = require("../../config/db");

// Saves the access mode ("code" / "code_names") and whether the host admits people
async function updateAccessSetting(sessionId, fields) {
  await db.query(
    `UPDATE user_access_settings SET access_mode = $2, requires_approval = $3 WHERE session_id = $1`,
    [sessionId, fields.accessMode, fields.requiresApproval]
  );
}

module.exports = updateAccessSetting;
