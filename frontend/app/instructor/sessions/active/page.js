// File: frontend/app/instructor/sessions/active/page.js
// Purpose: Active sessions (route "/instructor/sessions/active").
// Screens: SM-05 Active sessions

import SessionListPage from "../_sessions/SessionListPage";

export const metadata = {
  title: "Active sessions · Interactly",
};

// Shows the shared session list page for active sessions
export default function ActiveSessionsPage() {
  return <SessionListPage screenId="SM-05" title="Active sessions" kind="active" />;
}
