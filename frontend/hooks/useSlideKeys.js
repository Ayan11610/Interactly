// File: frontend/hooks/useSlideKeys.js
// Purpose: Lets the presenter change slide from the keyboard or a presentation clicker:
//          Right arrow / Page Down / Space = next, Left arrow / Page Up = previous.
//          Keys typed into a text box are left alone.
// Screens: LC-01, LC-02, LC-03

"use client";

import { useEffect } from "react";

const nextKeys = ["ArrowRight", "PageDown", " "];
const previousKeys = ["ArrowLeft", "PageUp"];

// enabled turns the keys on; onPrevious / onNext run on the matching key
export function useSlideKeys(enabled, onPrevious, onNext) {
  useEffect(() => {
    if (!enabled) {
      return undefined;
    }

    // Picks the action for the pressed key
    function handleKey(event) {
      const tag = event.target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || tag === "BUTTON") {
        return;
      }
      if (nextKeys.includes(event.key)) {
        event.preventDefault();
        onNext();
      } else if (previousKeys.includes(event.key)) {
        event.preventDefault();
        onPrevious();
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [enabled, onPrevious, onNext]);
}
