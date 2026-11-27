// File: frontend/app/instructor/sessions/[id]/participants/page.js
// Purpose: Session Participants page (route "/instructor/sessions/<id>/participants").
// Screens: SM-09 Session Participants

"use client";

import { useParams } from "next/navigation";
import ParticipantsView from "../../_details/ParticipantsView";

// Reads the session id from the URL and shows the participant list
export default function SessionParticipantsPage() {
  const params = useParams();
  return <ParticipantsView sessionId={params.id} />;
}
