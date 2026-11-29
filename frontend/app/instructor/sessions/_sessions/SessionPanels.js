// File: frontend/app/instructor/sessions/_sessions/SessionPanels.js
// Purpose: The three panels of the Sessions dashboard: "Live now" (table), "Recently completed"
//          and "Upcoming". The design's score chart needs quiz results (step 8), so for now the
//          completed panel lists the sessions by date. "Open control" (Live Control Center) is
//          greyed out: it is not in phase 1.
// Source: docs/design/screens/SM-01.html, ST-12.html, ST-13.html
// Screens: SM-01, ST-12, ST-13

import Link from "next/link";
import Card from "@/components/ui/Card/Card";
import Table from "@/components/ui/Table/Table";
import Button from "@/components/ui/Button/Button";
import EmptyState from "@/components/feedback/EmptyState/EmptyState";
import { formatShortDate } from "@/utils/sessionFormat";
import UpcomingList from "@/components/session/UpcomingList/UpcomingList";
import shared from "@/styles/page.module.css";
import styles from "./Sessions.module.css";

const liveColumns = [
  { key: "session", label: "Session" },
  { key: "connected", label: "Connected" },
  { key: "control", label: "" },
];

// A panel heading with a link on the right
function PanelHead({ title, linkText, href }) {
  return (
    <div className={shared.panelHead}>
      <h3 className={shared.panelTitle}>{title}</h3>
      <Link href={href} className={shared.panelLink}>
        {linkText}
      </Link>
    </div>
  );
}

// "Live now": live and paused sessions
export function LiveNowPanel({ sessions }) {
  const rows = [];
  for (const session of sessions) {
    const control = <Button disabled title="Coming soon">Open control</Button>;
    const name = (
      <Link href={"/instructor/sessions/" + session.id} className={styles.name}>
        {session.title}
      </Link>
    );
    rows.push({ session: name, connected: session.connectedCount, control: control });
  }
  return (
    <Card className={shared.panel}>
      <PanelHead title="Live now" linkText="Active sessions" href="/instructor/sessions/active" />
      {rows.length === 0 && <EmptyState compact title="Nothing is live right now" text="Start a session when you are ready for class." />}
      {rows.length > 0 && <Table columns={liveColumns} rows={rows} caption="Live sessions" />}
    </Card>
  );
}

// "Recently completed": the last five ended sessions
export function CompletedPanel({ sessions }) {
  return (
    <Card className={shared.panel}>
      <PanelHead title="Recently completed" linkText="All" href="/instructor/sessions/completed" />
      {sessions.length === 0 && <p className={shared.noMatch}>Sessions you end will show here.</p>}
      <ul className={styles.upcomingList}>
        {sessions.slice(0, 5).map((session) => (
          <li key={session.id}>
            <Link href={"/instructor/sessions/" + session.id} className={styles.upcomingTitle}>
              {session.title}
            </Link>
            <span className={styles.upcomingTime}>{formatShortDate(session.startTime)}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

// "Upcoming": the next four scheduled sessions
export function UpcomingPanel({ sessions }) {
  return (
    <Card className={shared.panel}>
      <h4 className={shared.panelTitle}>Upcoming</h4>
      {sessions.length === 0 && (
        <EmptyState compact title="No sessions yet" text="Run a presentation live to create your first session." actionLabel="Create session" actionHref="/instructor/sessions/new" />
      )}
      <UpcomingList sessions={sessions.slice(0, 4)} />
      <Link href="/instructor/sessions/upcoming" className={shared.panelLink}>
        All upcoming
      </Link>
    </Card>
  );
}
