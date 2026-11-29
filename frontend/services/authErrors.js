// File: frontend/services/authErrors.js
// Purpose: Turns Supabase auth error messages into short, friendly sentences for the forms.
// Screens: IAM-01 to IAM-09, ERR-11 (wrong password), ERR-12 (email already registered)

// Supabase error text (lower case, partial match) -> what we show the user.
// The list is checked from the top, so the more exact matches come first.
const knownErrors = [
  { match: "should be different from the old password", text: "That is your current password. Pick a new one you have not used here before." },
  { match: "known to be weak", text: "That password is too common and easy to guess. Pick a different one." },
  { match: "should contain at least one character", text: "Your password needs a mix of characters: lower case, upper case, a number (and a symbol if asked)." },
  { match: "auth session missing", text: "This reset link has expired. Ask for a new one." },
  { match: "invalid login credentials", text: "That email and password don't match. Try again or reset it." },
  { match: "email not confirmed", text: "Please confirm your email first. We can send you a new code." },
  { match: "user already registered", text: "This email already has an account. Log in instead." },
  { match: "already been registered", text: "Another account already uses this email." },
  { match: "unable to validate email", text: "That doesn't look like an email address." },
  { match: "token has expired or is invalid", text: "That code is wrong or has expired." },
  { match: "otp_expired", text: "That code is wrong or has expired." },
  { match: "for security purposes", text: "Please wait a minute before asking for another email." },
  { match: "rate limit", text: "Too many emails were sent. Please wait a little and try again." },
  { match: "password should be", text: "That password is too weak. Use at least 8 characters with a number." },
  { match: "same password", text: "Pick a password you have not used here before." },
  { match: "anonymous sign-ins are disabled", text: "Joining as a guest is turned off right now." },
  { match: "failed to fetch", text: "Can't reach the server. Check your internet connection." },
];

// Returns a friendly message for any error object or string. An error we don't know is
// shown as Supabase wrote it, so the real reason is never hidden.
export function friendlyAuthError(error) {
  let message = "";
  if (typeof error === "string") {
    message = error;
  } else if (error && error.message) {
    message = error.message;
  }

  const lower = message.toLowerCase();
  for (let i = 0; i < knownErrors.length; i++) {
    if (lower.includes(knownErrors[i].match)) {
      return knownErrors[i].text;
    }
  }
  if (message) {
    return message;
  }
  return "Something went wrong. Please try again.";
}
