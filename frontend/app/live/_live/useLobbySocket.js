// File: frontend/app/live/_live/useLobbySocket.js
// Purpose: Keeps a participant's phone connected to the session: it enters the lobby, then
//          listens for who is here, the session's status, its own status (admitted, removed)
//          and activity changes (a new slide, an activity starting / closing, live poll votes).
//          The connection closes when the page is left.
// Screens: SM-14, SM-15, SM-17, CAS-02, POL-05 to POL-08, TF-05 to TF-08, QZ-05 to QZ-08
// Diagram: activity diagram (Synchronize Session in Real Time)

"use client";

import { useEffect, useState } from "react";
import { connectSocket } from "@/services/socketClient";

// Returns the latest live values { people, sessionStatus, myStatus } (null until something
// changes) and activityTick, a number that goes up whenever the activity should be reloaded
export function useLobbySocket(token, sessionId) {
  const [people, setPeople] = useState(null);
  const [sessionStatus, setSessionStatus] = useState(null);
  const [myStatus, setMyStatus] = useState(null);
  const [activityTick, setActivityTick] = useState(0);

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
    socket.on("session:slide", () => setActivityTick((tick) => tick + 1));
    socket.on("activity:changed", () => setActivityTick((tick) => tick + 1));

    return () => {
      socket.disconnect();
    };
  }, [token, sessionId]);

  return { people: people, sessionStatus: sessionStatus, myStatus: myStatus, activityTick: activityTick };
}
