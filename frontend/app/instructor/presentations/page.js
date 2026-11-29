// File: frontend/app/instructor/presentations/page.js
// Purpose: Presentation dashboard (route "/instructor/presentations"): counts, the
//          presentations edited most recently and the most used activities.
//          "Shared with you" is left out (sharing is not in phase 1); "Run this month"
//          stays 0 until sessions exist (step 6).
// Screens: IS-01 Presentation Dashboard, ST-11, ST-15, IS-22, ERR-08

"use client";

import PageHeader from "@/components/ui/PageHeader/PageHeader";
import StatCard from "@/components/ui/StatCard/StatCard";
import ErrorState from "@/components/feedback/ErrorState/ErrorState";
import { useApiData } from "@/hooks/useApiData";
import { fetchPresentations } from "@/services/presentationService";
import { fetchActivities } from "@/services/activityService";
import CreateButton from "./_presentations/CreateButton";
import ContinueEditing from "@/components/presentation/ContinueEditing/ContinueEditing";
import PopularActivities from "./_presentations/PopularActivities";
import PresentationsSkeleton from "./_presentations/PresentationsSkeleton";
import styles from "@/styles/page.module.css";

// Loads the presentations and the activity bank together
async function loadDashboard(token) {
  const presentations = await fetchPresentations(token);
  const activities = await fetchActivities(token);
  return { presentations: presentations, activities: activities };
}

// Shows the loading, error or finished presentation dashboard
export default function PresentationDashboardPage() {
  const { data, error, errorStatus, retry, setData } = useApiData(loadDashboard, "dashboard");

  // Takes a deleted presentation out of the list without loading again
  function removePresentation(deleted) {
    const left = data.presentations.filter((item) => item.id !== deleted.id);
    setData({ presentations: left, activities: data.activities });
  }

  const header = <PageHeader screenId="IS-01" eyebrow="Presentation dashboard" title="Presentations" actions={<CreateButton />} />;

  if (error) {
    return <ErrorState text={error} onRetry={retry} status={errorStatus} />;
  }
  if (!data) {
    return (
      <>
        {header}
        <PresentationsSkeleton />
      </>
    );
  }

  return (
    <>
      {header}
      <div className={styles.stats}>
        <StatCard label="Presentations" value={data.presentations.length} swatch="var(--answer-a)" delay={0} />
        <StatCard label="Activities in bank" value={data.activities.length} swatch="var(--answer-b)" delay={40} />
        <StatCard label="Run this month" value={0} swatch="var(--accent-pine)" delay={80} />
      </div>
      <ContinueEditing title="Continue editing" presentations={data.presentations} onDeleted={removePresentation} />
      <PopularActivities activities={data.activities} />
    </>
  );
}
