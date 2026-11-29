// File: frontend/app/instructor/presentations/[id]/edit/page.js
// Purpose: Edit Presentation Details page (route "/instructor/presentations/<id>/edit").
// Screens: IS-05 Edit Presentation Details

"use client";

import { useParams } from "next/navigation";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import EditPresentationForm from "../../_presentations/EditPresentationForm";

// Reads the presentation id from the URL and shows the form
export default function EditPresentationPage() {
  const params = useParams();

  return (
    <>
      <PageHeader screenId="IS-05" eyebrow="Presentations" title="Edit Presentation Details" />
      <EditPresentationForm presentationId={params.id} />
    </>
  );
}
