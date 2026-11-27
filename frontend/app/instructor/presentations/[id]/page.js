// File: frontend/app/instructor/presentations/[id]/page.js
// Purpose: TEMPORARY page for "/instructor/presentations/<id>" until the Presentation
//          Editor (IS-04) is built in step 7, part 3. It only stops card links from
//          showing a 404. Replace this whole file in part 3.
// Screens: IS-04 (coming next)

"use client";

import { useParams } from "next/navigation";
import PageHeader from "@/components/PageHeader/PageHeader";
import EmptyState from "@/components/EmptyState/EmptyState";

// Shows a short note with a link to the details page
export default function TemporaryEditorPage() {
  const params = useParams();

  return (
    <>
      <PageHeader screenId="IS-04" eyebrow="Presentations" title="Presentation Editor" />
      <EmptyState
        title="The slide editor is coming next"
        text="You can already change this presentation's title and description."
        actionLabel="Edit details"
        actionHref={"/instructor/presentations/" + params.id + "/edit"}
      />
    </>
  );
}
