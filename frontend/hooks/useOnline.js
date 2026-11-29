// File: frontend/hooks/useOnline.js
// Purpose: Tells a page whether the browser is online, using the browser's own online /
//          offline events, so the "Connection lost" banner can come and go by itself.
// Screens: ERR-22 Connection Lost

"use client";

import { useEffect, useState } from "react";

// Returns { online, recheck }: recheck() reads the browser's state again ("Retry now")
export function useOnline() {
  const [online, setOnline] = useState(true);

  useEffect(() => {
    const goOnline = () => setOnline(true);
    const goOffline = () => setOnline(false);
    setOnline(navigator.onLine);
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  // Reads navigator.onLine again
  function recheck() {
    setOnline(navigator.onLine);
  }

  return { online: online, recheck: recheck };
}
