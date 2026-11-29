// File: server/sockets/index.js
// Purpose: Starts Socket.IO on the HTTP server: only logged-in users may connect, and each
//          connection gets the host and lobby handlers.
// Screens: SM-08, SM-09, SM-14, SM-15, SM-17 (live updates)

const { Server } = require("socket.io");
const env = require("../config/env");
const { setIo } = require("./io");
const socketAuth = require("./socketAuth");
const registerHostSocket = require("./sessions/hostSocket");
const registerLobbySocket = require("./sessions/lobbySocket");

// Attaches Socket.IO to the server started in index.js
function setupSockets(httpServer) {
  const io = new Server(httpServer, { cors: { origin: env.clientUrls } });
  io.use(socketAuth);
  io.on("connection", (socket) => {
    registerHostSocket(socket);
    registerLobbySocket(socket);
  });
  setIo(io);
}

module.exports = setupSockets;
