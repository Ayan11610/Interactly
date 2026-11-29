// File: frontend/app/instructor/sessions/page.js
// Purpose: Session dashboard (route "/instructor/sessions"): counts, what is live now,
//          recently completed sessions and the next sessions.
// Screens: SM-01 Session Dashboard, ST-12, ST-13, ERR-08

"use client";

import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import ErrorState from "@/components/feedback/ErrorState/ErrorState";
import { useApiData } from "@/hooks/useApiData";
import { fetchSessions } from "@/services/sessionService";
import CreateSessionButton from "./_sessions/CreateSessionButton";
import SessionStats from "./_sessions/SessionStats";
import { LiveNowPanel, CompletedPanel, UpcomingPanel } from "./_sessions/SessionPanels";
import { pickSessions } from "./_sessions/sessionKinds";
import columns from "@/styles/columns.module.css";

// Shows the loading, error or finished session dashboard
export default function SessionDashboardPage() {
  const { data, error, errorStatus, retry } = useApiData(fetchSessions, "session-dashboard");
  const header = <PageHeader screenId="SM-01" eyebrow="Session dashboard" title="Sessions" actions={<CreateSessionButton />} />;

  if (error) {
    return <ErrorState text={error} onRetry={retry} status={errorStatus} />;
  }
  if (!data) {
    return (
      <>
        {header}
        <Skeleton height={320} />
      </>
    );
  }

  return (
    <>
      {header}
      <SessionStats sessions={data} />
      <div className={columns.columns}>
        <div className={columns.wide}>
          <LiveNowPanel sessions={pickSessions(data, "active")} />
          <CompletedPanel sessions={pickSessions(data, "completed")} />
        </div>
        <div className={columns.narrow}>
          <UpcomingPanel sessions={pickSessions(data, "upcoming")} />
        </div>
      </div>
    </>
  );
}
