// File: frontend/services/socketClient.js
// Purpose: Opens the live connection (Socket.IO) to our backend with the login token.
//          Pages close it again when they are left.
// Screens: SM-08, SM-09 (host updates), SM-14, SM-15, SM-17 (lobby)

import { io } from "socket.io-client";

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

// Returns a connected (or connecting) socket; call socket.disconnect() when done
export function connectSocket(token) {
  return io(apiUrl, { auth: { token: token }, transports: ["websocket", "polling"] });
}
