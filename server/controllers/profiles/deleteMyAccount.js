// File: server/controllers/profiles/deleteMyAccount.js
// Purpose: Deletes the logged-in user's account and profile.
// Screens: IAM-12 (Account Settings), POP-02 (Delete account dialog)

const deleteAccount = require("../../services/profiles/deleteAccount");

// DELETE /api/profiles/me -> 204 (no body)
async function deleteMyAccount(req, res, next) {
  try {
    await deleteAccount(req.user.id);
    res.status(204).end();
  } catch (err) {
    next(err);
  }
}

module.exports = deleteMyAccount;
