// File: frontend/hooks/useActivityClock.js
// Purpose: The shared clock of a running activity, so every phone and the projector agree:
//          it counts from the server's startedAt (corrected for this device's clock) and
//          says which phase the activity is in.
//          phase: "idle" | "countdown" (get ready, CAS-02) | "open" (answering) |
//                 "timeup" (timer ended, waiting for the host) | "closed" (results)
// Screens: CAS-02, LC-01, LC-02, POL-05, TF-05, QZ-05
// Diagram: class diagram (SessionControl.timeLimit, startedAt)

"use client";

import { useEffect, useState } from "react";

// control = { status, timeLimit, startedAt }; serverNow is the server's time when it was loaded.
// Returns { phase, countdown (whole seconds before answers open), secondsLeft (null = no limit) }
export function useActivityClock(control, serverNow) {
  const [now, setNow] = useState(() => Date.now());
  const [offset, setOffset] = useState(0);

  // How far this device's clock is from the server's, measured when new data arrives
  useEffect(() => {
    if (serverNow) {
      setOffset(new Date(serverNow).getTime() - Date.now());
    }
  }, [serverNow]);

  // Ticks four times a second while the page is open
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(timer);
  }, []);

  if (!control || control.status === "idle") {
    return { phase: "idle", countdown: 0, secondsLeft: null };
  }

  const serverTime = now + offset;
  const start = new Date(control.startedAt).getTime();

  let secondsLeft = null;
  if (control.timeLimit !== null) {
    secondsLeft = Math.max(0, Math.ceil((start + control.timeLimit * 1000 - serverTime) / 1000));
  }
  if (control.status === "closed") {
    return { phase: "closed", countdown: 0, secondsLeft: secondsLeft };
  }
  if (serverTime < start) {
    return { phase: "countdown", countdown: Math.ceil((start - serverTime) / 1000), secondsLeft: control.timeLimit };
  }
  if (secondsLeft === 0) {
    return { phase: "timeup", countdown: 0, secondsLeft: 0 };
  }
  return { phase: "open", countdown: 0, secondsLeft: secondsLeft };
}
