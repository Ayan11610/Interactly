// File: server/sockets/sessions/notify.js
// Purpose: Sends live updates after something changes. Rooms:
//          "session:<id>"      every participant's phone in that session (lobby)
//          "participant:<id>"  one participant's phone(s)
//          "host:<id>"         the instructor's pages for that session (SM-08, SM-09,
//                              LC-01 control panel, LC-02 projector)
// Screens: SM-08, SM-09, SM-14, SM-15, SM-17, LC-01, LC-02, POL-04 to POL-08, TF-04 to TF-08,
//          QZ-04 to QZ-08
// Diagram: class diagram (LiveSession.synchronizeSession()), activity diagram
//          (Synchronize Session in Real Time, Pause Session & Notify Participants)

const { getIo } = require("../io");
const findConnectedNames = require("../../queries/sessionParticipants/findConnectedNames");

const shownNames = 8;

// Someone joined, left, was admitted or removed: phones get the new names and count,
// and the host's pages are told to reload their numbers
async function notifyPeopleChanged(sessionId) {
  const io = getIo();
  if (!io) {
    return;
  }
  const names = await findConnectedNames(sessionId);
  io.to("session:" + sessionId).emit("lobby:people", { names: names.slice(0, shownNames), connectedCount: names.length });
  io.to("host:" + sessionId).emit("host:changed", { sessionId: sessionId });
}

// The session started, paused, resumed or ended: every phone in it is told
function notifySessionStatus(sessionId, status) {
  const io = getIo();
  if (io) {
    io.to("session:" + sessionId).emit("session:status", { status: status });
  }
}

// One person was admitted or removed: only their phone is told. A removed person's phone
// also leaves the session room, so it stops getting the lobby's updates.
function notifyParticipant(sessionId, participantId, connectionStatus) {
  const io = getIo();
  if (!io) {
    return;
  }
  const room = "participant:" + participantId;
  io.to(room).emit("participant:status", { connectionStatus: connectionStatus });
  if (connectionStatus === "removed" || connectionStatus === "left") {
    io.in(room).socketsLeave("session:" + sessionId);
  }
}

// The instructor moved to another slide: the host's pages (control panel, projector) reload,
// and the phones learn the new slide id (step 8 uses it to open activity slides)
function notifySlideChanged(sessionId, slideId) {
  const io = getIo();
  if (!io) {
    return;
  }
  io.to("host:" + sessionId).emit("host:changed", { sessionId: sessionId });
  io.to("session:" + sessionId).emit("session:slide", { slideId: slideId });
}

// An activity started, closed, got more time or got an answer: the host's pages reload, and
// the phones reload too when toPhones is true (not for every answer, only for live poll bars)
function notifyActivityChanged(sessionId, toPhones) {
  const io = getIo();
  if (!io) {
    return;
  }
  io.to("host:" + sessionId).emit("host:changed", { sessionId: sessionId });
  if (toPhones) {
    io.to("session:" + sessionId).emit("activity:changed", { sessionId: sessionId });
  }
}

module.exports = { notifyPeopleChanged, notifySessionStatus, notifyParticipant, notifySlideChanged, notifyActivityChanged };
