// File: frontend/hooks/useHostUpdates.js
// Purpose: Lets an instructor's session page update live: it watches the session over
//          Socket.IO and calls onChange whenever someone joins, leaves, is admitted or removed,
//          or the session changes status.
// Screens: SM-04, SM-08 (Connected / Waiting), SM-09 (participant list)
// Diagram: class diagram (LiveSession.monitorParticipation())

"use client";

import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { connectSocket } from "@/services/socketClient";

// sessionId is the session to watch; onChange runs on every change (e.g. a quiet reload)
export function useHostUpdates(sessionId, onChange) {
  const { session } = useAuth();
  const token = session ? session.access_token : "";

  useEffect(() => {
    if (!token) {
      return undefined;
    }
    const socket = connectSocket(token);
    socket.on("connect", () => {
      socket.emit("host:watch", { sessionId: Number(sessionId) }, () => {});
    });
    socket.on("host:changed", () => onChange());
    return () => {
      socket.disconnect();
    };
    // onChange is a quiet reload from useApiData; it does not need to restart the connection
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, sessionId]);
}
