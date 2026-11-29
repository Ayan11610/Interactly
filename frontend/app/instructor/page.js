// File: frontend/app/instructor/page.js
// Purpose: Instructor home (route "/instructor"): greeting, quick actions, this month's
//          numbers, recent presentations and the next sessions. The numbers come from
//          GET /api/dashboard/summary; the AI insight card comes in the AI phase.
// Screens: GEN-01 (Instructor Main Dashboard), ST-02 (loading), ERR-08 (failed to load)

"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { fetchDashboardSummary } from "@/services/dashboardService";
import ErrorState from "@/components/feedback/ErrorState/ErrorState";
import DashboardHeader from "./_dashboard/DashboardHeader";
import DashboardSkeleton from "./_dashboard/DashboardSkeleton";
import StatRow from "./_dashboard/StatRow";
import RecentPresentations from "./_dashboard/RecentPresentations";
import NextUp from "./_dashboard/NextUp";
import styles from "./_dashboard/Dashboard.module.css";

// Loads the summary and shows the loading, error or finished dashboard
export default function InstructorDashboardPage() {
  const { session, profile } = useAuth();
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState("");
  const [errorStatus, setErrorStatus] = useState(undefined);
  const [attempt, setAttempt] = useState(0);
  const accessToken = session ? session.access_token : "";

  useEffect(() => {
    let active = true;

    // Asks the backend for the dashboard numbers
    async function loadSummary() {
      try {
        const loaded = await fetchDashboardSummary(accessToken);
        if (active) {
          setSummary(loaded);
          setError("");
        }
      } catch (err) {
        if (active) {
          setError(err.message);
          setErrorStatus(err.status);
        }
      }
    }

    if (accessToken) {
      loadSummary();
    }
    return () => {
      active = false;
    };
  }, [accessToken, attempt]);

  // Clears the error and loads again (the Reload button)
  function retry() {
    setError("");
    setSummary(null);
    setAttempt(attempt + 1);
  }

  const name = profile ? profile.name : "";

  if (error) {
    return <ErrorState text={error} onRetry={retry} status={errorStatus} />;
  }
  if (!summary) {
    return <DashboardSkeleton name={name} />;
  }

  return (
    <>
      <DashboardHeader name={name} showActions />
      <StatRow stats={summary.stats} />
      <div className={styles.columns}>
        <div className={styles.wide}>
          <RecentPresentations presentations={summary.recentPresentations} onDeleted={retry} />
        </div>
        <div className={styles.narrow}>
          <NextUp sessions={summary.upcomingSessions} />
        </div>
      </div>
    </>
  );
}
