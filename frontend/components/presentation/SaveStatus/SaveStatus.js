// File: frontend/components/presentation/SaveStatus/SaveStatus.js
// Purpose: The "Saved · All changes saved 10s ago" part of the editor toolbar. It also shows
//          "Saving…" while a change is being sent and "Not saved" with the reason if it failed.
// Source: docs/design/screens/IS-04.html (toolbar)
// Screens: IS-04 Presentation Editor

"use client";

import { useEffect, useState } from "react";
import Badge from "@/components/ui/Badge/Badge";
import styles from "./SaveStatus.module.css";

// Returns "All changes saved 10s ago" style text for the time of the last save
function savedText(savedAt, now) {
  if (!savedAt) {
    return "All changes saved";
  }
  const seconds = Math.max(0, Math.round((now - savedAt) / 1000));
  if (seconds < 60) {
    return "All changes saved " + seconds + "s ago";
  }
  return "All changes saved " + Math.floor(seconds / 60) + " min ago";
}

// save = { status: "saved" | "saving" | "error", savedAt: Date or null, message }
export default function SaveStatus({ save }) {
  const [now, setNow] = useState(Date.now());

  // Moves the clock on every 5 seconds so "10s ago" stays right
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 5000);
    return () => clearInterval(timer);
  }, []);

  if (save.status === "saving") {
    return (
      <span className={styles.status} role="status">
        <Badge tone="lemon">Saving…</Badge>
      </span>
    );
  }
  if (save.status === "error") {
    return (
      <span className={styles.status} role="alert">
        <Badge tone="peach">Not saved</Badge>
        <span className={styles.statusText}>{save.message}</span>
      </span>
    );
  }
  return (
    <span className={styles.status} role="status">
      <Badge tone="mint">Saved</Badge>
      <span className={styles.statusText}>{savedText(save.savedAt, now)}</span>
    </span>
  );
}
