// File: frontend/app/instructor/live-control/_live/NotRunning.js
// Purpose: Shown instead of the control panel when the session is not running: it has not
//          started yet, or it has ended.
// Screens: LC-01 (empty state, ST-11 design)

import PageHeader from "@/components/ui/PageHeader/PageHeader";
import EmptyState from "@/components/feedback/EmptyState/EmptyState";

// session is the loaded session (scheduled or ended)
export default function NotRunning({ session }) {
  let title = "This session has ended";
  let text = "Its results stay on the session page.";
  if (session.status === "scheduled") {
    title = "This session hasn't started";
    text = "Start it from the session page, then come back here to run it.";
  }

  return (
    <>
      <PageHeader screenId="LC-01" eyebrow="Live control" title={session.title} />
      <EmptyState title={title} text={text} actionLabel="Go to session" actionHref={"/instructor/sessions/" + session.id} />
    </>
  );
}
