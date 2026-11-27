// File: frontend/app/instructor/sessions/_sessions/sessionTables.js
// Purpose: The table columns and rows for each session list, as in the designs (without the
//          Course column, owner decision). Numbers that need participants or scores show "—"
//          until those parts are built; Start, Open control and Report are greyed out
//          "Coming soon" until step 6 part 2 and later phases.
// Source: docs/design/screens/SM-05.html, SM-06.html, SM-07.html
// Screens: SM-05, SM-06, SM-07

import Link from "next/link";
import Badge from "@/components/Badge/Badge";
import Button from "@/components/Button/Button";
import { formatClock, formatJoinCode, formatSessionTime, formatShortDate } from "@/services/sessionFormat";
import styles from "./Sessions.module.css";

export const sessionColumns = {
  active: [
    { key: "session", label: "Session" },
    { key: "started", label: "Started" },
    { key: "connected", label: "Connected" },
    { key: "status", label: "Status" },
  ],
  upcoming: [
    { key: "session", label: "Session" },
    { key: "when", label: "When" },
    { key: "code", label: "Join code" },
    { key: "start", label: "" },
  ],
  completed: [
    { key: "session", label: "Session" },
    { key: "date", label: "Date" },
    { key: "people", label: "People" },
    { key: "score", label: "Avg. score" },
    { key: "report", label: "" },
  ],
};

// A greyed-out button for actions that come later
function soonButton(label) {
  return (
    <Button disabled title="Coming soon">
      {label}
    </Button>
  );
}

// Builds one table row for a session in the given list
export function buildSessionRow(session, kind) {
  if (kind === "active") {
    let status = <Badge tone="mint" live>Live</Badge>;
    if (session.status === "paused") {
      status = <Badge tone="lemon">Paused</Badge>;
    }
    return {
      session: <span className={styles.name}>{session.title}</span>,
      started: formatClock(session.startTime),
      connected: "—",
      status: status,
    };
  }
  if (kind === "upcoming") {
    return {
      session: (
        <Link href={"/instructor/sessions/" + session.id + "/edit"} className={styles.name}>
          {session.title}
        </Link>
      ),
      when: formatSessionTime(session.startTime),
      code: <span className={styles.code}>{formatJoinCode(session.sessionCode)}</span>,
      start: soonButton("Start"),
    };
  }
  return {
    session: <span className={styles.name}>{session.title}</span>,
    date: formatShortDate(session.startTime),
    people: "—",
    score: "—",
    report: soonButton("Report"),
  };
}
