// File: frontend/app/instructor/live-control/_live/ElapsedTimer.js
// Purpose: The clock in the live bar: how long the session has been running, e.g. "12:05"
//          or "1:02:09". It counts from the real start time and ticks every second.
// Source: docs/design/screens/LC-01.dc.html (clock next to the buttons)
// Screens: LC-01, LC-03

"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon/Icon";
import styles from "./LiveControl.module.css";

// Writes a number with two digits, e.g. 5 -> "05"
function pad(number) {
  return String(number).padStart(2, "0");
}

// Turns seconds into "m:ss" or "h:mm:ss"
function formatElapsed(totalSeconds) {
  const seconds = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const rest = seconds % 60;
  if (hours > 0) {
    return hours + ":" + pad(minutes) + ":" + pad(rest);
  }
  return minutes + ":" + pad(rest);
}

// startTime is when the session really started
export default function ElapsedTimer({ startTime }) {
  const [now, setNow] = useState(() => Date.now());

  // Ticks once a second while the page is open
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const elapsed = (now - new Date(startTime).getTime()) / 1000;

  return (
    <span className={styles.timer} aria-label="Time since the session started">
      <Icon name="clock" />
      {formatElapsed(elapsed)}
    </span>
  );
}
