// File: frontend/app/instructor/sessions/[id]/edit/page.js
// Purpose: Edit Session Details page (route "/instructor/sessions/<id>/edit").
// Screens: SM-03 Edit Session Details

"use client";

import { useParams } from "next/navigation";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import EditSessionForm from "../../_sessions/EditSessionForm";

// Reads the session id from the URL and shows the form
export default function EditSessionPage() {
  const params = useParams();

  return (
    <>
      <PageHeader screenId="SM-03" eyebrow="Sessions" title="Edit session details" />
      <EditSessionForm sessionId={params.id} />
    </>
  );
}
