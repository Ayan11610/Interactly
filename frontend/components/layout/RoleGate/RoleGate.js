// File: frontend/components/layout/RoleGate/RoleGate.js
// Purpose: Wraps a page that only some roles may open. Logged-out visitors are sent to log in;
//          logged-in users with another role see Access Denied (IAM-18).
//          This only hides pages; the backend checks the role again on every request.
//          If the account can't be loaded (server down, offline) the full error page shows.
// Screens: IAM-18 Access Denied, ERR-21 / ERR-29 (account didn't load), and every protected page

"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { homePathForRole } from "@/services/authService";
import AccessDenied from "@/components/feedback/AccessDenied/AccessDenied";
import ServerDownPage from "@/components/feedback/ErrorPage/ServerDownPage";
import AppLoader from "@/components/layout/AppLoader/AppLoader";

// allowedRoles e.g. ["instructor"]; loginPath is where logged-out visitors go
export default function RoleGate({ allowedRoles, loginPath = "/login", children }) {
  const router = useRouter();
  const { session, profile, loading, profileError } = useAuth();

  // Sends logged-out visitors to the login page once we know they are logged out
  useEffect(() => {
    if (!loading && !session) {
      router.replace(loginPath);
    }
  }, [loading, session, loginPath, router]);

  // Shows the loading screen (ST-01) while we find out who is logged in
  if (loading || !session) {
    return <AppLoader />;
  }
  if (profileError) {
    return <ServerDownPage />;
  }
  if (!profile || !allowedRoles.includes(profile.role)) {
    let homeHref = "/";
    if (profile) {
      homeHref = homePathForRole(profile.role);
    }
    return <AccessDenied homeHref={homeHref} />;
  }
  return children;
}
