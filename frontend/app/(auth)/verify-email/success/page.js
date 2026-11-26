// File: frontend/app/(auth)/verify-email/success/page.js
// Purpose: Shown after a correct email code (route "/verify-email/success", optional "?next=").
// Screens: IAM-08 Email Verification Successful

import { Suspense } from "react";
import AuthSplitLayout from "../../_auth/AuthSplitLayout";
import VerifiedCard from "../../_auth/VerifiedCard";

export const metadata = {
  title: "Email verified · Interactly",
};

// Suspense is needed because the card reads the next path from the URL
export default function VerifySuccessPage() {
  return (
    <AuthSplitLayout screenCode="IAM-08" handNote="welcome aboard">
      <Suspense fallback={null}>
        <VerifiedCard />
      </Suspense>
    </AuthSplitLayout>
  );
}
