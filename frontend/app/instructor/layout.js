// File: frontend/app/instructor/layout.js
// Purpose: Frame for every instructor page ("/instructor/..."): only instructors get in
//          (others see Access Denied, IAM-18), and every page sits inside the app shell
//          (SideNav + TopBar).
// Screens: GEN-01 and every instructor page; IAM-18 for other roles

"use client";

import RoleGate from "@/components/layout/RoleGate/RoleGate";
import AppShell from "@/components/layout/AppShell/AppShell";

// Checks the role first, then draws the shell around the page
export default function InstructorLayout({ children }) {
  return (
    <RoleGate allowedRoles={["instructor"]} loginPath="/login">
      <AppShell>{children}</AppShell>
    </RoleGate>
  );
}
