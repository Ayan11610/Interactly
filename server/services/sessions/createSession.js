// File: server/services/sessions/createSession.js
// Purpose: Creates a scheduled session for one of the instructor's presentations, with a
//          new 6-digit join code, its join link and its access settings.
// Screens: SM-02 (Create Session), ST-34 (Session created)
// Diagram: sequence 5.5.8 (createSession() -> generateJoinCode() -> sessionCode, joinLink;
//          configureAccess(mode) -> accessMode), class diagram (LiveSession)

const env = require("../../config/env");
const insertSession = require("../../queries/liveSessions/insertSession");
const findSessionById = require("../../queries/liveSessions/findSessionById");
const isSessionCodeTaken = require("../../queries/liveSessions/isSessionCodeTaken");
const generateJoinCode = require("../../utils/generateJoinCode");
const validateSession = require("./validateSession");
const formatSession = require("./formatSession");

const maxTries = 10;

// Returns a join code that no other session uses (a clash is very rare, so a few tries are enough)
async function makeUniqueJoinCode() {
  for (let attempt = 0; attempt < maxTries; attempt++) {
    const code = generateJoinCode();
    const taken = await isSessionCodeTaken(code);
    if (!taken) {
      return code;
    }
  }
  throw new Error("Could not find a free join code");
}

// Checks the body, saves the session and returns it
async function createSession(instructorId, body) {
  const fields = await validateSession(instructorId, body, null);
  fields.sessionCode = await makeUniqueJoinCode();
  fields.joinLink = env.clientUrl + "/join?code=" + fields.sessionCode;

  const sessionId = await insertSession(instructorId, fields);
  const row = await findSessionById(sessionId, instructorId);
  return formatSession(row);
}

module.exports = createSession;
