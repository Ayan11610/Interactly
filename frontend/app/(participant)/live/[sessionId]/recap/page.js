// File: frontend/app/(participant)/live/[sessionId]/recap/page.js
// Purpose: The participant's recap page (route "/live/<id>/recap"). Only participants and
//          guests get in.
// Screens: QZ-08 Participant quiz results

"use client";

import { useParams } from "next/navigation";
import RoleGate from "@/components/layout/RoleGate/RoleGate";
import RecapView from "../../_recap/RecapView";

// Checks the role, then shows the recap
export default function RecapPage() {
  const params = useParams();
  return (
    <RoleGate allowedRoles={["participant", "guest"]} loginPath="/join">
      <RecapView sessionId={params.sessionId} />
    </RoleGate>
  );
}
