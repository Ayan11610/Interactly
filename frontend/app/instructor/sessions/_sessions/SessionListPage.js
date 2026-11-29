// File: frontend/app/instructor/sessions/_sessions/SessionListPage.js
// Purpose: The page frame shared by the three session lists: header with "Create session"
//          and the list. Suspense is needed because the list reads ?created= from the URL.
// Source: docs/design/screens/SM-05.html, SM-06.html, SM-07.html
// Screens: SM-05, SM-06, SM-07

import { Suspense } from "react";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import CreateSessionButton from "./CreateSessionButton";
import SessionListView from "./SessionListView";

// title and kind ("active", "upcoming", "completed") pick the list
export default function SessionListPage({ title, kind }) {
  return (
    <>
      <PageHeader eyebrow="Sessions" title={title} actions={<CreateSessionButton />} />
      <Suspense fallback={<Skeleton height={320} />}>
        <SessionListView kind={kind} />
      </Suspense>
    </>
  );
}
