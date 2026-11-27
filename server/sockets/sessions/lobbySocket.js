// File: server/sockets/sessions/lobbySocket.js
// Purpose: A participant's phone enters the live lobby ("lobby:enter"). While connected they
//          count as "connected" (an "away" person comes back); when the last tab of that
//          person closes they become "away". Waiting, left and removed people do not change.
// Screens: SM-14 (Session Lobby), SM-15 (waiting room)
// Diagram: class diagram (SessionParticipant.updateConnectionStatus(status)),
//          state machine (Session Interrupted -> Session Recovered)

const findParticipantByUser = require("../../queries/sessionParticipants/findParticipantByUser");
const setStatusByUser = require("../../queries/sessionParticipants/setStatusByUser");
const { notifyPeopleChanged } = require("./notify");

// Adds the lobby handlers to one connection
function registerLobbySocket(socket) {
  // { sessionId } -> joins the session and participant rooms; reply { ok }
  socket.on("lobby:enter", async (message, reply) => {
    try {
      const sessionId = Number(message && message.sessionId);
      const participant = await findParticipantByUser(sessionId, socket.data.userId);
      if (!participant || participant.connection_status === "removed") {
        return reply({ ok: false });
      }
      socket.join("session:" + sessionId);
      socket.join("participant:" + participant.id);
      socket.data.lobby = { sessionId: sessionId, participantId: participant.id };

      const changed = await setStatusByUser(sessionId, socket.data.userId, ["away"], "connected");
      if (changed) {
        await notifyPeopleChanged(sessionId);
      }
      reply({ ok: true });
    } catch (err) {
      reply({ ok: false });
    }
  });

  // When the connection closes, the person is away unless another tab of theirs is still open
  socket.on("disconnect", async () => {
    const lobby = socket.data.lobby;
    if (!lobby) {
      return;
    }
    try {
      const room = socket.nsp.adapter.rooms.get("participant:" + lobby.participantId);
      if (room && room.size > 0) {
        return;
      }
      const changed = await setStatusByUser(lobby.sessionId, socket.data.userId, ["connected"], "away");
      if (changed) {
        await notifyPeopleChanged(lobby.sessionId);
      }
    } catch (err) {
      console.error("Lobby disconnect failed:", err.message);
    }
  });
}

module.exports = registerLobbySocket;
