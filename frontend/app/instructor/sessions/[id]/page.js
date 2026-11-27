// File: frontend/app/instructor/sessions/[id]/page.js
// Purpose: Session Details page (route "/instructor/sessions/<id>").
// Screens: SM-08 Session Details

"use client";

import { useParams } from "next/navigation";
import SessionDetailsView from "../_details/SessionDetailsView";

// Reads the session id from the URL and shows the details
export default function SessionDetailsPage() {
  const params = useParams();
  return <SessionDetailsView sessionId={params.id} screenId="SM-08" eyebrow="Session Details" />;
}
