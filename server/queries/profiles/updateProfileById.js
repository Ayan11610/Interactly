// File: server/queries/profiles/updateProfileById.js
// Purpose: SQL to save a user's name, designation (title) and email on their profile.
// Diagram: class diagram (User.updateProfile(name, email), Instructor.designation)

const db = require("../../config/db");

// Saves the three fields and returns the updated row, or null if the profile does not exist
async function updateProfileById(userId, fields) {
  const result = await db.query(
    `UPDATE profiles
     SET name = $2, designation = $3, email = $4, updated_at = NOW()
     WHERE id = $1
     RETURNING id, name, email, role, designation, total_sessions, created_at`,
    [userId, fields.name, fields.designation, fields.email]
  );

  if (result.rows.length === 0) {
    return null;
  }
  return result.rows[0];
}

module.exports = updateProfileById;
