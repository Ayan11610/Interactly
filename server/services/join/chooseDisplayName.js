// File: server/services/join/chooseDisplayName.js
// Purpose: Picks the name a person is shown with in a session. Registered participants use
//          their profile name. Guests type a name; it is required when the host turned on
//          "Ask for names" (access mode code_names), otherwise an empty name becomes "Guest 4821".
// Screens: SM-13 (Join, "Your name"), SM-02 ("Ask for names")

const cleanText = require("../../utils/cleanText");
const makeReasonError = require("../../utils/makeReasonError");

const maxNameLength = 40;

// profile is the person's profile; typedName is what they typed (may be undefined)
function chooseDisplayName(profile, namesRequired, typedName) {
  if (profile.role === "participant" && profile.name) {
    return profile.name;
  }

  let name = null;
  if (typedName !== undefined) {
    name = cleanText(typedName, "Your name", maxNameLength);
  }
  if (name) {
    return name;
  }
  if (namesRequired) {
    throw makeReasonError(400, "This session asks for your name", "name_required");
  }
  // e.g. "Guest 4821", from the last digits of the user id so it stays the same on rejoin
  const digits = profile.id.replace(/[^0-9]/g, "");
  return "Guest " + digits.slice(-4).padStart(4, "0");
}

module.exports = chooseDisplayName;
