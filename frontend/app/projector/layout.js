// File: frontend/app/projector/layout.js
// Purpose: Frame for the projector page ("/projector/<session id>"). Only instructors get in,
//          and there is no menu or top bar: the page fills the whole screen.
// Screens: LC-02 Live Presentation Screen; IAM-18 for other roles

"use client";

import RoleGate from "@/components/layout/RoleGate/RoleGate";

// Checks the role, then shows the page on its own
export default function ProjectorLayout({ children }) {
  return (
    <RoleGate allowedRoles={["instructor"]} loginPath="/login">
      {children}
    </RoleGate>
  );
}
