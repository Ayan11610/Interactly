// File: frontend/components/feedback/ErrorPage/HomeButton.js
// Purpose: The "Go to dashboard" button of the error pages. It leads to the right place for
//          whoever is looking: instructors to their dashboard, participants and guests to
//          the join page, and logged-out visitors to the home page.
// Screens: ERR-01, ERR-06

"use client";

import Button from "@/components/ui/Button/Button";
import { useAuth } from "@/hooks/useAuth";
import { homePathForRole } from "@/services/authService";

// variant is the Button variant (primary for the main button)
export default function HomeButton({ variant = "primary" }) {
  const { profile } = useAuth();

  if (!profile) {
    return (
      <Button href="/" variant={variant} size="lg">
        Go home
      </Button>
    );
  }
  const label = profile.role === "instructor" ? "Go to dashboard" : "Join a session";
  return (
    <Button href={homePathForRole(profile.role)} variant={variant} size="lg">
      {label}
    </Button>
  );
}
