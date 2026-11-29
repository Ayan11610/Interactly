// File: frontend/app/instructor/activity-bank/[id]/preview/page.js
// Purpose: Activity preview page (route "/instructor/activity-bank/<activity id>/preview").
// Screens: POL-03 Poll Preview, TF-03 Activity Preview, QZ-03 Quiz Preview

"use client";

import { useParams } from "next/navigation";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import ErrorState from "@/components/feedback/ErrorState/ErrorState";
import { useApiData } from "@/hooks/useApiData";
import { fetchActivity } from "@/services/activityService";
import ActivityPreview from "../../_editor/ActivityPreview";

// Loads the activity from the URL id, then shows the preview
export default function ActivityPreviewPage() {
  const params = useParams();
  const { data, error, errorStatus, retry } = useApiData((token) => fetchActivity(token, params.id), params.id);

  if (error) {
    return <ErrorState title="This activity didn't load" text={error} onRetry={retry} status={errorStatus} />;
  }
  if (!data) {
    return <Skeleton height={420} />;
  }
  return <ActivityPreview activity={data} />;
}
