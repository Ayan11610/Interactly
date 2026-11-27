// File: frontend/app/instructor/sessions/_details/ActivitiesCard.js
// Purpose: "Activities in this session": the activity slides of the session's presentation,
//          in slide order. Responses need the activities to run (step 8), so they show "—".
// Source: docs/design/screens/SM-08.html ("Activities in this session")
// Screens: SM-04, SM-08

"use client";

import Card from "@/components/Card/Card";
import Table from "@/components/Table/Table";
import Skeleton from "@/components/Skeleton/Skeleton";
import { useApiData } from "@/hooks/useApiData";
import { fetchPresentation } from "@/services/presentationService";
import { activityTypes, getActivityTypeLabel } from "@/services/activityTypes";
import shared from "../../presentations/_presentations/Presentations.module.css";

const columns = [
  { key: "number", label: "#" },
  { key: "activity", label: "Activity" },
  { key: "type", label: "Type" },
  { key: "responses", label: "Responses" },
];

// Builds the table rows from the presentation's activity slides
function buildRows(slides) {
  const rows = [];
  for (const slide of slides) {
    if (slide.slideType === "activity") {
      const type = slide.activity.activityType;
      rows.push({
        number: rows.length + 1,
        activity: slide.activity.title,
        type: (
          <span className={shared.typeChip} style={{ background: activityTypes[type].tint }}>
            {getActivityTypeLabel(type)}
          </span>
        ),
        responses: "—",
      });
    }
  }
  return rows;
}

// presentationId is the session's presentation (null if it was deleted)
export default function ActivitiesCard({ presentationId }) {
  const loader = (token) => fetchPresentation(token, presentationId);
  const { data, error } = useApiData(loader, presentationId);

  let body = <Skeleton height={120} />;
  if (!presentationId) {
    body = <p className={shared.noMatch}>The presentation for this session was deleted.</p>;
  } else if (error) {
    body = <p className={shared.noMatch}>{error}</p>;
  } else if (data) {
    const rows = buildRows(data.slides);
    body = <Table columns={columns} rows={rows} caption="Activities in this session" />;
    if (rows.length === 0) {
      body = <p className={shared.noMatch}>This presentation has no activities yet.</p>;
    }
  }

  return (
    <Card className={shared.panel}>
      <h3 className={shared.panelTitle}>Activities in this session</h3>
      {body}
    </Card>
  );
}
