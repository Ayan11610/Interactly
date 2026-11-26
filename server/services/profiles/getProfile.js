// File: server/services/profiles/getProfile.js
// Purpose: Reads the logged-in user's profile. Supabase Auth owns the email, so if the
//          login email has changed (IAM-12 email change) the profile copy is updated first.
// Screens: every logged-in page; IAM-12 (after an email change)
// Diagram: class diagram (User)

const findProfileById = require("../../queries/profiles/findProfileById");
const updateProfileById = require("../../queries/profiles/updateProfileById");
const formatProfile = require("./formatProfile");

// Returns the formatted profile, or null if the user has no profile yet.
// user = req.user from requireAuth ({ id, email, ... })
async function getProfile(user) {
  const row = await findProfileById(user.id);
  if (!row) {
    return null;
  }

  if (user.email && user.email !== row.email) {
    const updated = await updateProfileById(user.id, {
      name: row.name,
      designation: row.designation,
      email: user.email,
    });
    return formatProfile(updated);
  }
  return formatProfile(row);
}

module.exports = getProfile;
