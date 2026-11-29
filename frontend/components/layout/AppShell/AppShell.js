// File: frontend/components/layout/AppShell/AppShell.js
// Purpose: The frame around every instructor page: SideNav on the left, TopBar on top,
//          and the page itself in the main column. Below about 790px the menu stacks on top.
//          The user card shows the real name and role from the profile.
// Source: docs/design/system/layouts.md (1. Instructor desktop)
//          While the browser is offline, the "Connection lost" banner sits on top (ERR-22).
// Screens: GEN-01, GEN-09, GEN-10, GEN-11 and every instructor page, ERR-22

"use client";

import { useAuth } from "@/hooks/useAuth";
import { useOnline } from "@/hooks/useOnline";
import { getInitials } from "@/utils/userDisplay";
import { getPlanName } from "@/utils/planName";
import { RoughFilter } from "@/components/ui/Doodles/Doodles";
import SideNav from "@/components/layout/SideNav/SideNav";
import TopBar from "@/components/layout/TopBar/TopBar";
import ConnectionBanner from "@/components/feedback/ConnectionBanner/ConnectionBanner";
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
  const connection = useOnline();

  return (
    <>
      {!connection.online && <ConnectionBanner onRetry={connection.recheck} />}
      <div className={styles.shell}>
        <RoughFilter />
        <SideNav user={user} />
        <div className={styles.column}>
          <TopBar user={user} />
          <main className={styles.main}>{children}</main>
        </div>
      </div>
    </>
  );
}
