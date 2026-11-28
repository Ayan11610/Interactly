// File: server/services/sessions/getSession.js
// Purpose: Loads one of the instructor's sessions.
// Screens: SM-03 (Edit Session Details), SM-04, SM-08, SM-10 (QR code)

const findOwnSession = require("./findOwnSession");
const formatSession = require("./formatSession");
const makeQrSvg = require("../../utils/makeQrSvg");

// Returns the formatted session with joinQr (the join link's QR code as SVG text), or throws 404
async function getSession(instructorId, idFromUrl) {
  const row = await findOwnSession(instructorId, idFromUrl);
  const session = formatSession(row);
  session.joinQr = await makeQrSvg(session.joinLink);
  return session;
}

module.exports = getSession;
