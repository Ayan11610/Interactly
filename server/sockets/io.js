// File: server/sockets/io.js
// Purpose: Keeps the one Socket.IO server so other files (e.g. notify.js) can send messages
//          without passing it around.
// Screens: SM-08, SM-09, SM-14, SM-15, SM-17 (live updates)

let io = null;

// Saves the Socket.IO server (called once by sockets/index.js)
function setIo(server) {
  io = server;
}

// Returns the Socket.IO server, or null before it is set up (e.g. in scripts)
function getIo() {
  return io;
}

module.exports = { setIo, getIo };
