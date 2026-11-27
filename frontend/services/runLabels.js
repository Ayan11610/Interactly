// File: frontend/services/runLabels.js
// Purpose: Small helpers shared by the activity cards: the bar labels ("A · Stack" for a
//          quiz, the option text for polls and True / False), the correct answer line, and
//          the timer text ("0:34").
// Screens: LC-01, LC-02, POL-04 to POL-08, TF-04 to TF-08, QZ-04 to QZ-08

import { letters } from "@/services/activityContent";

// Returns [{ label, count }] for ResultBars
export function makeBars(activity, counts) {
  const bars = [];
  for (let index = 0; index < activity.options.length; index++) {
    let label = activity.options[index].text;
    if (activity.activityType === "quiz") {
      label = letters[index] + " · " + label;
    }
    let count = 0;
    if (counts) {
      count = counts[index];
    }
    bars.push({ label: label, count: count });
  }
  return bars;
}

// Returns "B · Queue" style text for the correct options, or "" for polls
export function correctText(activity) {
  const parts = [];
  for (let index = 0; index < activity.options.length; index++) {
    if (activity.options[index].correct) {
      parts.push(letters[index] + " · " + activity.options[index].text);
    }
  }
  return parts.join(", ");
}

// Turns seconds into "0:34"
export function formatSeconds(seconds) {
  return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0");
}
