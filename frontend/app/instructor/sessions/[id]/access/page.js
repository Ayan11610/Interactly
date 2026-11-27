// File: frontend/app/instructor/sessions/[id]/access/page.js
// Purpose: Session Access Information page (route "/instructor/sessions/<id>/access").
// Screens: SM-10 Session Access Information

"use client";

import { useParams } from "next/navigation";
import AccessView from "../../_details/AccessView";

// Reads the session id from the URL and shows the access page
export default function SessionAccessPage() {
  const params = useParams();
  return <AccessView sessionId={params.id} />;
}
