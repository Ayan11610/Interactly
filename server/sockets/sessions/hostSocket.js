// File: server/sockets/sessions/hostSocket.js
// Purpose: The instructor's pages for one session listen for changes ("host:watch"), so the
//          Connected / Waiting numbers and the participant list update without reloading.
// Screens: SM-08 (Session Details), SM-09 (Session Participants)
// Diagram: class diagram (LiveSession.monitorParticipation())

const findSessionById = require("../../queries/liveSessions/findSessionById");

// Adds the "host:watch" handler to one connection
function registerHostSocket(socket) {
  // { sessionId } -> joins the host room if the session is this instructor's; reply { ok }
  socket.on("host:watch", async (message, reply) => {
    try {
      const sessionId = Number(message && message.sessionId);
      const session = await findSessionById(sessionId, socket.data.userId);
      if (!session) {
        return reply({ ok: false });
      }
      socket.join("host:" + session.id);
      reply({ ok: true });
    } catch (err) {
      reply({ ok: false });
    }
  });
}

module.exports = registerHostSocket;
