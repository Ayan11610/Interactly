// File: frontend/app/instructor/activity-bank/_activities/ActivityBankView.js
// Purpose: The activity table with search, type filters and sort, shared by the Activity Bank
//          and the Activity Library (the two designs are the same). After IS-12 creates an
//          activity it opens the bank with ?created=<id> and the ST-32 toast is shown.
//          The toast's View button opens the new activity in its editor.
// Source: docs/design/screens/IS-10.html, IS-11.html, ST-15.html, ST-32.html
// Screens: IS-10, IS-11, ST-15, ST-32, IS-23, ERR-08

"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import EmptyState from "@/components/feedback/EmptyState/EmptyState";
import ErrorState from "@/components/feedback/ErrorState/ErrorState";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import Button from "@/components/ui/Button/Button";
import Toast from "@/components/ui/Toast/Toast";
import { useApiData } from "@/hooks/useApiData";
import { fetchActivities } from "@/services/activityService";
import { getActivityTypeLabel } from "@/utils/activityTypes";
import ActivityToolbar from "./ActivityToolbar";
import ActivityTable from "./ActivityTable";
import DeleteActivityDialog from "./DeleteActivityDialog";
import shared from "@/styles/page.module.css";

// Returns the activities that match the search text and type, in the chosen order
function filterAndSort(activities, search, type, sort) {
  const words = search.trim().toLowerCase();
  const shown = [];
  for (const activity of activities) {
    const typeMatches = type === "" || activity.activityType === type;
    if (typeMatches && activity.title.toLowerCase().includes(words)) {
      shown.push(activity);
    }
  }
  if (sort === "title") {
    shown.sort((a, b) => a.title.localeCompare(b.title));
  }
  return shown;
}

// Shows the toolbar and table (or the loading, error and empty states)
export default function ActivityBankView() {
  const params = useSearchParams();
  const { data, error, errorStatus, retry, setData } = useApiData(fetchActivities, "activity-bank");
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [sort, setSort] = useState("recent");
  const [toDelete, setToDelete] = useState(null);
  const [createdId, setCreatedId] = useState(Number(params.get("created")));

  if (error) {
    return <ErrorState text={error} onRetry={retry} status={errorStatus} />;
  }
  if (!data) {
    return <Skeleton height={320} />;
  }
  if (data.length === 0) {
    return (
      <EmptyState
        title="Your activity bank is empty"
        text="Make a quiz, poll or true / false question to reuse in any presentation."
        actionLabel="Create activity"
        actionHref="/instructor/activity-bank/new"
      />
    );
  }

  // Takes the deleted activity out of the list and closes the pop-up
  function handleDeleted(deleted) {
    setToDelete(null);
    setData(data.filter((item) => item.id !== deleted.id));
  }

  const shown = filterAndSort(data, search, type, sort);
  const created = data.find((item) => item.id === createdId);

  return (
    <>
      <ActivityToolbar search={search} onSearch={setSearch} type={type} onType={setType} sort={sort} onSort={setSort} />
      {shown.length === 0 && <p className={shared.noMatch}>No activities match these filters.</p>}
      {shown.length > 0 && <ActivityTable activities={shown} onDelete={setToDelete} />}
      {toDelete && <DeleteActivityDialog activity={toDelete} onDeleted={handleDeleted} onClose={() => setToDelete(null)} />}
      {created && (
        <Toast
          title="Activity created"
          text={getActivityTypeLabel(created.activityType) + " · " + created.title}
          onClose={() => setCreatedId(0)}
          action={
            <Button href={"/instructor/activity-bank/" + created.id} size="md">
              View
            </Button>
          }
        />
      )}
    </>
  );
}
