// File: frontend/services/accountService.js
// Purpose: Supabase Auth helpers for the account screens: change email with a 6-digit code,
//          change password, and forget the login after the account is deleted.
//          Every helper returns { error } with a friendly message, or { error: "" } on success.
// Screens: IAM-12 (Account Settings), IAM-13 (Change Password), POP-02 (Delete account)

import { supabase } from "./supabaseClient";
import { friendlyAuthError } from "@/utils/authErrors";

// Asks Supabase to email a 6-digit code to the new address. The email only changes
// after the code is entered (verifyEmailChange).
export async function requestEmailChange(newEmail) {
  const { error } = await supabase.auth.updateUser({ email: newEmail });
  if (error) {
    return { error: friendlyAuthError(error) };
  }
  return { error: "" };
}

// Checks a code from an email-change email. email is the address the code was sent to.
// Our Supabase project has "Secure email change" on, so a code is sent to BOTH the new and
// the current address, and the email only changes once both are entered.
// done is true when the change is finished: Supabase then gives a fresh login whose email
// is the new one, and accessToken is returned so the profile can be updated.
// done is false (with no error) when Supabase is still waiting for the other code.
export async function verifyEmailChange(email, code) {
  const { data, error } = await supabase.auth.verifyOtp({ email: email, token: code, type: "email_change" });
  if (error) {
    return { error: friendlyAuthError(error), done: false, accessToken: "" };
  }
  if (!data.session) {
    return { error: "", done: false, accessToken: "" };
  }
  return { error: "", done: true, accessToken: data.session.access_token };
}

// Checks a code typed on IAM-12 against the inbox it may have come from.
// step "either" (first code): we don't know which inbox it came from, so the new address
// is tried first, then the current one. step "new" / "current": only that address.
// Returns { result, matched }: result from verifyEmailChange, matched "new" or "current".
export async function checkEmailChangeCode(step, newEmail, currentEmail, code) {
  if (step === "current") {
    return { result: await verifyEmailChange(currentEmail, code), matched: "current" };
  }
  const result = await verifyEmailChange(newEmail, code);
  if (!result.error || step === "new") {
    return { result: result, matched: "new" };
  }
  return { result: await verifyEmailChange(currentEmail, code), matched: "current" };
}

// Checks the current password by logging in with it again, then saves the new one.
// The user stays logged in on this device.
export async function changePassword(email, currentPassword, newPassword) {
  const check = await supabase.auth.signInWithPassword({ email: email, password: currentPassword });
  if (check.error) {
    if (check.error.message.toLowerCase().includes("invalid login credentials")) {
      return { error: "Your current password is not right." };
    }
    return { error: friendlyAuthError(check.error) };
  }

  const { error } = await supabase.auth.updateUser({ password: newPassword });
  if (error) {
    return { error: friendlyAuthError(error) };
  }
  return { error: "" };
}

// Removes the login from this browser only. Used after the account is deleted, when
// asking Supabase to end the session everywhere would fail because the user is gone.
export async function forgetLogin() {
  await supabase.auth.signOut({ scope: "local" });
}
