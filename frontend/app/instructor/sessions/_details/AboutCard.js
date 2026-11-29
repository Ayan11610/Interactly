// File: frontend/app/instructor/sessions/_details/AboutCard.js
// Purpose: The "About this session" card: presentation, when, join code, access and status.
//          The design's Course row is left out (owner decision, step 6).
// Source: docs/design/screens/SM-08.html ("About this session")
// Screens: SM-04, SM-08

import Link from "next/link";
import Card from "@/components/ui/Card/Card";
import SessionStatusBadge from "@/components/session/SessionStatusBadge/SessionStatusBadge";
import { formatClock, formatJoinCode, formatSessionTime } from "@/utils/sessionFormat";
import shared from "@/styles/page.module.css";
import styles from "./Details.module.css";

// Returns the "When" text for the session's status
function whenText(session) {
  if (session.status === "scheduled") {
    return formatSessionTime(session.startTime);
  }
  if (session.status === "ended" && session.endTime) {
    return formatSessionTime(session.startTime) + " to " + formatClock(session.endTime);
  }
  return "Started " + formatSessionTime(session.startTime);
}

// Returns e.g. "Anyone with the code · names required · waiting room"
function accessText(session) {
  let text = "Anyone with the code";
  if (session.accessMode === "code_names") {
    text = text + " · names required";
  }
  if (session.requiresApproval) {
    text = text + " · waiting room";
  }
  return text;
}

// session is the loaded session
export default function AboutCard({ session }) {
  let presentation = <span>Deleted presentation</span>;
  if (session.presentationId) {
    presentation = <Link href={"/instructor/presentations/" + session.presentationId}>{session.title}</Link>;
  }

  return (
    <Card>
      <h3 className={shared.panelTitle}>About this session</h3>
      <dl className={styles.facts}>
        <dt>Presentation</dt>
        <dd>{presentation}</dd>
        <dt>When</dt>
        <dd>{whenText(session)}</dd>
        <dt>Join code</dt>
        <dd className={styles.code}>{formatJoinCode(session.sessionCode)}</dd>
        <dt>Access</dt>
        <dd>{accessText(session)}</dd>
        <dt>Status</dt>
        <dd>
          <SessionStatusBadge status={session.status} />
        </dd>
      </dl>
    </Card>
  );
}
