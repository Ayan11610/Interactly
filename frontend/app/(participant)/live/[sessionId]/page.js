// File: frontend/app/(participant)/live/[sessionId]/page.js
// Purpose: The participant's live session page (route "/live/<id>"). Only participants and
//          guests get in; anyone else is sent to the Join page.
// Screens: SM-14 Session Lobby, SM-15 Waiting for Session to Start, SM-17 Session Ended

"use client";

import { useParams } from "next/navigation";
import RoleGate from "@/components/layout/RoleGate/RoleGate";
import LobbyView from "../_live/LobbyView";

// Checks the role, then shows the lobby
export default function LiveSessionPage() {
  const params = useParams();
  return (
    <RoleGate allowedRoles={["participant", "guest"]} loginPath="/join">
      <LobbyView sessionId={params.sessionId} />
    </RoleGate>
  );
}
