// File: frontend/app/instructor/live-control/page.js
// Purpose: The "Live control" menu link (route "/instructor/live-control"). It lists the
//          sessions that are running now; each one opens its control panel. With none
//          running it points to the sessions page.
// Screens: LC-01 (way in from the SideNav)

"use client";

import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Card from "@/components/ui/Card/Card";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import ErrorState from "@/components/feedback/ErrorState/ErrorState";
import EmptyState from "@/components/feedback/EmptyState/EmptyState";
import { useApiData } from "@/hooks/useApiData";
import { fetchSessions } from "@/services/sessionService";
import { formatClock } from "@/utils/sessionFormat";
import SessionStatusBadge from "@/components/session/SessionStatusBadge/SessionStatusBadge";
import styles from "./_live/LiveStart.module.css";

// Keeps only the live and paused sessions
function pickRunning(sessions) {
  const running = [];
  for (const session of sessions) {
    if (session.status === "live" || session.status === "paused") {
      running.push(session);
    }
  }
  return running;
}

// Shows the running sessions, or the empty state
export default function LiveControlStartPage() {
  const { data, error, errorStatus, retry } = useApiData(fetchSessions, "running");

  let body = <Skeleton height={200} />;
  if (error) {
    body = <ErrorState title="Your sessions didn't load" text={error} onRetry={retry} status={errorStatus} />;
  } else if (data && pickRunning(data).length === 0) {
    body = (
      <EmptyState
        title="No session is running"
        text="Start a session, then control its slides and the projector from here."
        actionLabel="Go to sessions"
        actionHref="/instructor/sessions"
      />
    );
  } else if (data) {
    body = (
      <Card>
        <h3 className={styles.cardTitle}>Running now</h3>
        <ul className={styles.runningList}>
          {pickRunning(data).map((session) => (
            <li key={session.id}>
              <Link href={"/instructor/live-control/" + session.id} className={styles.runningTitle}>
                {session.title}
              </Link>
              <span className={styles.runningMeta}>
                <SessionStatusBadge status={session.status} />
                Started {formatClock(session.startTime)}
              </span>
            </li>
          ))}
        </ul>
      </Card>
    );
  }

  return (
    <>
      <PageHeader screenId="LC-01" eyebrow="Live control" title="Live control" />
      {body}
    </>
  );
}
