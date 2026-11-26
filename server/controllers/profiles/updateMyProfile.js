// File: server/controllers/profiles/updateMyProfile.js
// Purpose: Saves changes to the logged-in user's profile (name and title).
// Screens: IAM-11 (Edit Profile), IAM-12 (Account Settings, after an email change)

const updateProfile = require("../../services/profiles/updateProfile");

// PATCH /api/profiles/me { name?, designation? } -> 200 { profile }; 400 if "role" is sent
async function updateMyProfile(req, res, next) {
  try {
    const body = req.body || {};
    const profile = await updateProfile(req.user, body);
    res.json({ profile: profile });
  } catch (err) {
    next(err);
  }
}

module.exports = updateMyProfile;
