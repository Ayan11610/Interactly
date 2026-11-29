// File: frontend/components/ui/Select/useListClose.js
// Purpose: Closes an open Select list when the user clicks outside it, or presses Escape
//          wherever the focus is.
// Screens: every screen with a Select

"use client";

import { useEffect } from "react";

// open says if the list is open; boxRef wraps the Select; close() closes the list
export function useListClose(open, boxRef, close) {
  useEffect(() => {
    if (!open) {
      return undefined;
    }
    // A click outside the Select closes the list
    function handleOutside(event) {
      if (boxRef.current && !boxRef.current.contains(event.target)) {
        close();
      }
    }
    // Escape closes the list
    function handleEscape(event) {
      if (event.key === "Escape") {
        close();
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEscape);
    };
    // close only calls setOpen(false), so it does not need to restart the listeners
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, boxRef]);
}
