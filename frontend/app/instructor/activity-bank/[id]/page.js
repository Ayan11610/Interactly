// File: frontend/app/instructor/activity-bank/[id]/page.js
// Purpose: Activity editor page (route "/instructor/activity-bank/<activity id>").
// Screens: POL-01, POL-02, TF-01, TF-02, QZ-01, QZ-02, ERR-36 (failed to load)

"use client";

import { useParams } from "next/navigation";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import ErrorState from "@/components/feedback/ErrorState/ErrorState";
import { useApiData } from "@/hooks/useApiData";
import { fetchActivity } from "@/services/activityService";
import ActivityEditor from "../_editor/ActivityEditor";

// Loads the activity from the URL id, then shows the editor
export default function ActivityEditorPage() {
  const params = useParams();
  const { data, error, errorStatus, retry } = useApiData((token) => fetchActivity(token, params.id), params.id);

  if (error) {
    return <ErrorState title="Couldn't load this activity" text={error} onRetry={retry} status={errorStatus} />;
  }
  if (!data) {
    return <Skeleton height={420} />;
  }
  return <ActivityEditor activity={data} />;
}
