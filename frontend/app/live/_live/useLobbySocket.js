// File: frontend/app/live/_live/useLobbySocket.js
// Purpose: Keeps a participant's phone connected to the session: it enters the lobby, then
//          listens for who is here, the session's status and its own status (admitted, removed).
//          The connection closes when the page is left.
// Screens: SM-14, SM-15, SM-17
// Diagram: activity diagram (Synchronize Session in Real Time)

"use client";

import { useEffect, useState } from "react";
import { connectSocket } from "@/services/socketClient";

// Returns the latest live values { people, sessionStatus, myStatus } (null until something changes)
export function useLobbySocket(token, sessionId) {
  const [people, setPeople] = useState(null);
  const [sessionStatus, setSessionStatus] = useState(null);
  const [myStatus, setMyStatus] = useState(null);

  useEffect(() => {
    if (!token) {
      return undefined;
    }
    const socket = connectSocket(token);

    // (Re)enters the lobby every time the connection is made, e.g. after a network drop
    socket.on("connect", () => {
      socket.emit("lobby:enter", { sessionId: Number(sessionId) }, () => {});
    });
    socket.on("lobby:people", (message) => setPeople(message));
    socket.on("session:status", (message) => setSessionStatus(message.status));
    socket.on("participant:status", (message) => setMyStatus(message.connectionStatus));

    return () => {
      socket.disconnect();
    };
  }, [token, sessionId]);

  return { people: people, sessionStatus: sessionStatus, myStatus: myStatus };
}
