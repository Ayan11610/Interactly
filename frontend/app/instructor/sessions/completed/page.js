// File: frontend/app/instructor/sessions/completed/page.js
// Purpose: Completed sessions (route "/instructor/sessions/completed").
// Screens: SM-07 Completed sessions

import SessionListPage from "../_sessions/SessionListPage";

export const metadata = {
  title: "Completed sessions · Interactly",
};

// Shows the shared session list page for completed sessions
export default function CompletedSessionsPage() {
  return <SessionListPage screenId="SM-07" title="Completed sessions" kind="completed" />;
}
