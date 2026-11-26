// File: server/services/profiles/createProfile.js
// Purpose: Creates the profile for a newly signed-up (or guest) user, the first time they log in.
//          Decides the role: anonymous users are always guests (whatever their metadata says);
//          others keep the role they picked at sign-up, which must be "instructor" or "participant".
// Diagram: sequence 5.5.1 (Register and Sign Up: register -> updateProfile -> Registration Successful)

const findProfileById = require("../../queries/profiles/findProfileById");
const insertProfile = require("../../queries/profiles/insertProfile");
const formatProfile = require("./formatProfile");

const allowedSignUpRoles = ["instructor", "participant"];

// Works out the role for a new profile from the verified Supabase user.
// isAnonymous comes from Supabase itself, so it is checked first and cannot be faked.
// Throws a 400 error if a registered user's sign-up role is missing or not allowed.
function chooseRole(user) {
  if (user.isAnonymous) {
    return "guest";
  }
  if (allowedSignUpRoles.includes(user.signUpData.role)) {
    return user.signUpData.role;
  }
  const error = new Error("Role must be instructor or participant");
  error.status = 400;
  throw error;
}

// Returns the user's profile, creating it first if it does not exist yet.
// created tells the caller whether a new row was made.
async function createProfile(user) {
  const existing = await findProfileById(user.id);
  if (existing) {
    return { profile: formatProfile(existing), created: false };
  }

  let name = null;
  if (typeof user.signUpData.name === "string" && user.signUpData.name.trim() !== "") {
    name = user.signUpData.name.trim();
  }

  const inserted = await insertProfile({
    id: user.id,
    name: name,
    email: user.email || null,
    role: chooseRole(user),
  });

  // Two requests at the same moment: the other one created it, so read it back
  if (!inserted) {
    const again = await findProfileById(user.id);
    return { profile: formatProfile(again), created: false };
  }
  return { profile: formatProfile(inserted), created: true };
}

module.exports = createProfile;
