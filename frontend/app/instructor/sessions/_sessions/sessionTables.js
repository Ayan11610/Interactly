// File: frontend/app/instructor/sessions/_sessions/sessionTables.js
// Purpose: The table columns and rows for each session list, as in the designs (without the
//          Course column, owner decision). Session names open Session Details (SM-08); Start
//          opens the POP-06 pop-up. Scores need step 8 and show "—"; Report (REP-03) is greyed
//          out "Coming soon" (Reports are a later phase).
// Source: docs/design/screens/SM-05.html, SM-06.html, SM-07.html
// Screens: SM-05, SM-06, SM-07

import Link from "next/link";
import Badge from "@/components/ui/Badge/Badge";
import Button from "@/components/ui/Button/Button";
import { formatClock, formatJoinCode, formatSessionTime, formatShortDate } from "@/utils/sessionFormat";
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

// The session's name as a link to Session Details (SM-08)
function nameLink(session) {
  return (
    <Link href={"/instructor/sessions/" + session.id} className={styles.name}>
      {session.title}
    </Link>
  );
}

// Builds one table row for a session in the given list; onStart(session) opens POP-06
export function buildSessionRow(session, kind, onStart) {
  if (kind === "active") {
    let status = <Badge tone="mint" live>Live</Badge>;
    if (session.status === "paused") {
      status = <Badge tone="lemon">Paused</Badge>;
    }
    return {
      session: nameLink(session),
      started: formatClock(session.startTime),
      connected: session.connectedCount,
      status: status,
    };
  }
  if (kind === "upcoming") {
    return {
      session: nameLink(session),
      when: formatSessionTime(session.startTime),
      code: <span className={styles.code}>{formatJoinCode(session.sessionCode)}</span>,
      start: (
        <Button icon="play" onClick={() => onStart(session)}>
          Start
        </Button>
      ),
    };
  }
  return {
    session: nameLink(session),
    date: formatShortDate(session.startTime),
    people: session.participantCount,
    score: "—",
    report: soonButton("Report"),
  };
}
