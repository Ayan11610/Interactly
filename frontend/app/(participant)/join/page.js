// File: frontend/app/(participant)/join/page.js
// Purpose: Join a session (route "/join"). Open to everyone: guests join without an account.
//          Suspense is needed because the view reads ?code= from a join link.
// Screens: SM-13 Join Session, SM-19 to SM-25

import { Suspense } from "react";
import AppLoader from "@/components/layout/AppLoader/AppLoader";
import JoinView from "./_join/JoinView";

export const metadata = {
  title: "Join a session · Interactly",
};

// Shows the join screens
export default function JoinPage() {
  return (
    <Suspense fallback={<AppLoader />}>
      <JoinView />
    </Suspense>
  );
}
