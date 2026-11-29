// File: frontend/app/(participant)/live/_live/useLobbySocket.js
// Purpose: Keeps a participant's phone connected to the session: it enters the lobby, then
//          listens for who is here, the session's status, its own status (admitted, removed)
//          and activity changes (a new slide, an activity starting / closing, live poll votes).
//          The connection closes when the page is left. It also reports the connection:
//          "lost" while Socket.IO tries to reconnect, "failed" after 5 tries in a row.
// Screens: SM-14, SM-15, SM-17, CAS-02, POL-05 to POL-08, TF-05 to TF-08, QZ-05 to QZ-08,
//          ERR-22 (lost), ERR-23 (reconnection failed)
// Diagram: activity diagram (Synchronize Session in Real Time)

"use client";

import { useEffect, useRef, useState } from "react";
import { connectSocket } from "@/services/socketClient";

const triesBeforeFailed = 5;

// Returns the latest live values { people, sessionStatus, myStatus } (null until something
// changes), activityTick (goes up whenever the activity should be reloaded, also after a
// reconnect), connection ("ok" | "lost" | "failed") and reconnect() for "Retry now"
export function useLobbySocket(token, sessionId) {
  const [people, setPeople] = useState(null);
  const [sessionStatus, setSessionStatus] = useState(null);
  const [myStatus, setMyStatus] = useState(null);
  const [activityTick, setActivityTick] = useState(0);
  const [connection, setConnection] = useState("ok");
  const socketRef = useRef(null);

  useEffect(() => {
    if (!token) {
      return undefined;
    }
    const socket = connectSocket(token);
    socketRef.current = socket;
    let connectedBefore = false;

    // (Re)enters the lobby every time the connection is made, e.g. after a network drop,
    // and reloads the activity in case something changed meanwhile
    socket.on("connect", () => {
      socket.emit("lobby:enter", { sessionId: Number(sessionId) }, () => {});
      setConnection("ok");
      if (connectedBefore) {
        setActivityTick((tick) => tick + 1);
      }
      connectedBefore = true;
    });
    socket.on("disconnect", (reason) => {
      if (reason !== "io client disconnect") {
        setConnection("lost");
      }
    });
    // Socket.IO keeps trying by itself; after 5 tries the phone says so (ERR-23)
    socket.io.on("reconnect_attempt", (attempt) => {
      if (attempt > triesBeforeFailed) {
        setConnection("failed");
      }
    });
    socket.on("lobby:people", (message) => setPeople(message));
    socket.on("session:status", (message) => setSessionStatus(message.status));
    socket.on("participant:status", (message) => setMyStatus(message.connectionStatus));
    socket.on("session:slide", () => setActivityTick((tick) => tick + 1));
    socket.on("activity:changed", () => setActivityTick((tick) => tick + 1));

    return () => {
      socketRef.current = null;
      socket.disconnect();
    };
  }, [token, sessionId]);

  // "Retry now": starts a fresh try straight away
  function reconnect() {
    const socket = socketRef.current;
    if (socket) {
      setConnection("lost");
      socket.disconnect();
      socket.connect();
    }
  }

  return {
    people: people,
    sessionStatus: sessionStatus,
    myStatus: myStatus,
    activityTick: activityTick,
    connection: connection,
    reconnect: reconnect,
  };
}
