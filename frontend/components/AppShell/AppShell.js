// File: frontend/components/AppShell/AppShell.js
// Purpose: The frame around every instructor page: SideNav on the left, TopBar on top,
//          and the page itself in the main column. Below about 790px the menu stacks on top.
//          The user card shows the real name and role from the profile.
// Source: docs/design/system/layouts.md (1. Instructor desktop)
// Screens: GEN-01, GEN-09, GEN-10, GEN-11 and every instructor page

"use client";

import { useAuth } from "@/hooks/useAuth";
import { getInitials } from "@/services/userDisplay";
import { getPlanName } from "@/services/planName";
import { RoughFilter } from "@/components/Doodles/Doodles";
import SideNav from "@/components/SideNav/SideNav";
import TopBar from "@/components/TopBar/TopBar";
import styles from "./AppShell.module.css";

// Builds the user details for the SideNav card and the TopBar avatar
function buildUser(profile) {
  if (!profile) {
    return null;
  }
  const name = profile.name || profile.email || "Instructor";
  const role = profile.role.charAt(0).toUpperCase() + profile.role.slice(1);
  return {
    initials: getInitials(profile.name),
    name: name,
    meta: role + " · " + getPlanName(profile),
  };
}

// Wraps a page in the app frame. children is the page content.
export default function AppShell({ children }) {
  const { profile } = useAuth();
  const user = buildUser(profile);

  return (
    <div className={styles.shell}>
      <RoughFilter />
      <SideNav user={user} />
      <div className={styles.column}>
        <TopBar user={user} />
        <main className={styles.main}>{children}</main>
      </div>
    </div>
  );
}
