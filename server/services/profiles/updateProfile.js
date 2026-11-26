// File: server/services/profiles/updateProfile.js
// Purpose: Business rules for editing a profile. Only the name and the title (designation)
//          can be changed here. The role can never be changed, so a body with "role" is refused.
//          The email is always copied from the verified Supabase login, never from the body,
//          so after an email change (IAM-12) the profile picks up the new address.
// Screens: IAM-11 (Edit Profile), IAM-12 (Account Settings, after an email change)
// Diagram: class diagram (User.updateProfile(name, email))

const findProfileById = require("../../queries/profiles/findProfileById");
const updateProfileById = require("../../queries/profiles/updateProfileById");
const formatProfile = require("./formatProfile");

const maxLength = 100;

// Makes an error that the error handler will send with this status code
function makeError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

// Checks one text field. Returns the trimmed text, or null when it is empty.
// Throws a 400 error if it is not text or is too long.
function cleanText(value, label) {
  if (typeof value !== "string") {
    throw makeError(400, label + " must be text");
  }
  const trimmed = value.trim();
  if (trimmed.length > maxLength) {
    throw makeError(400, label + " must be " + maxLength + " characters or fewer");
  }
  if (trimmed === "") {
    return null;
  }
  return trimmed;
}

// Updates the profile of the logged-in user. body may hold name and/or designation;
// a field that is left out keeps its current value. Returns the formatted profile.
async function updateProfile(user, body) {
  if (body.role !== undefined) {
    throw makeError(400, "Role cannot be changed");
  }

  const existing = await findProfileById(user.id);
  if (!existing) {
    throw makeError(404, "Profile not found");
  }

  let name = existing.name;
  if (body.name !== undefined) {
    name = cleanText(body.name, "Name");
    if (!name) {
      throw makeError(400, "Please enter your name");
    }
  }

  let designation = existing.designation;
  if (body.designation !== undefined) {
    designation = cleanText(body.designation, "Title");
  }

  const updated = await updateProfileById(user.id, {
    name: name,
    designation: designation,
    email: user.email || existing.email,
  });
  return formatProfile(updated);
}

module.exports = updateProfile;
