// File: server/utils/generateJoinCode.js
// Purpose: Makes a random 6-digit join code such as "482913" (shown as "482 913").
//          The session service checks that no other session already uses it.
// Screens: SM-02 (Create Session), SM-10 (Session Access Information)
// Diagram: class diagram (LiveSession.generateJoinCode(): string)

const crypto = require("crypto");

// Returns 6 random digits as text; leading zeros are kept (e.g. "045210")
function generateJoinCode() {
  const number = crypto.randomInt(0, 1000000);
  return String(number).padStart(6, "0");
}

module.exports = generateJoinCode;
