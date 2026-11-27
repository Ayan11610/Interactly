// File: frontend/app/instructor/sessions/upcoming/page.js
// Purpose: Upcoming sessions (route "/instructor/sessions/upcoming").
// Screens: SM-06 Upcoming sessions

import SessionListPage from "../_sessions/SessionListPage";

export const metadata = {
  title: "Upcoming sessions · Interactly",
};

// Shows the shared session list page for upcoming sessions
export default function UpcomingSessionsPage() {
  return <SessionListPage screenId="SM-06" title="Upcoming sessions" kind="upcoming" />;
}
