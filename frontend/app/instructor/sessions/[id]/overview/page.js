// File: frontend/app/instructor/sessions/[id]/overview/page.js
// Purpose: Session Overview page (route "/instructor/sessions/<id>/overview"). The design is
//          the same as Session Details (SM-08), so both pages share one view.
// Screens: SM-04 Session Overview

"use client";

import { useParams } from "next/navigation";
import SessionDetailsView from "../../_details/SessionDetailsView";

// Reads the session id from the URL and shows the overview
export default function SessionOverviewPage() {
  const params = useParams();
  return <SessionDetailsView sessionId={params.id} screenId="SM-04" eyebrow="Session Overview" />;
}
