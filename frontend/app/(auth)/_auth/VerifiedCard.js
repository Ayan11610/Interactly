// File: frontend/app/(auth)/_auth/VerifiedCard.js
// Purpose: Content of the "Email verified" card. The button goes to "?next=" if the user came
//          from a link on our site (e.g. a join link); otherwise to the home page for their role,
//          which is read from AuthContext.
// Screens: IAM-08 Email Verification Successful

"use client";

import { useSearchParams } from "next/navigation";
import Button from "@/components/ui/Button/Button";
import { useAuth } from "@/hooks/useAuth";
import { homePathForRole } from "@/services/authService";
import { safeNextPath } from "@/utils/safeNextPath";
import AuthHeading from "./AuthHeading";
import { SuccessIcon } from "./StatusIcons";

// Shows the tick, the message and "Go to dashboard" (or "Continue" back to the next path)
export default function VerifiedCard() {
  const { profile } = useAuth();
  const params = useSearchParams();
  const nextPath = safeNextPath(params.get("next"));

  let homePath = "/login";
  let buttonText = "Go to dashboard";
  if (nextPath !== "") {
    homePath = nextPath;
    buttonText = "Continue";
  } else if (profile) {
    homePath = homePathForRole(profile.role);
  }

  return (
    <>
      <SuccessIcon />
      <AuthHeading title="Email verified" text="Your account is ready. Create your first presentation or start a session." />
      <Button href={homePath} variant="primary" size="lg" block>
        {buttonText}
      </Button>
    </>
  );
}
