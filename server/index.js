// File: server/index.js
// Purpose: Starts the HTTP server and Socket.IO. The app itself is built in app.js.
// Screens: none (project setup)

const http = require("http");
const app = require("./app");
const env = require("./config/env");
const setupSockets = require("./sockets");

// A plain HTTP server, with Socket.IO attached for live session updates
const server = http.createServer(app);
setupSockets(server);

server.listen(env.port, () => {
  console.log(`Interactly server running on port ${env.port}`);
});
