// File: server/services/profiles/deleteAccount.js
// Purpose: Deletes the logged-in user's account. The Supabase Auth user is deleted with the
//          service role key; the profiles row goes with it (ON DELETE CASCADE in migration 001).
// Screens: IAM-12 (Account Settings, Danger zone), POP-02 (Delete account dialog)

const supabase = require("../../config/supabase");

// Deletes the Supabase user with this id. Throws if Supabase refuses.
async function deleteAccount(userId) {
  const { error } = await supabase.auth.admin.deleteUser(userId);
  if (error) {
    throw error;
  }
}

module.exports = deleteAccount;
