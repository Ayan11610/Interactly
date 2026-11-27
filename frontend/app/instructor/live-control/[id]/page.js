// File: frontend/app/instructor/live-control/[id]/page.js
// Purpose: Live control panel page (route "/instructor/live-control/<session id>").
// Screens: LC-01 Live Presentation Control Panel, LC-03 Presentation Navigation Panel

"use client";

import { useParams } from "next/navigation";
import LiveControlView from "../_live/LiveControlView";

// Reads the session id from the URL and shows the control panel
export default function LiveControlPage() {
  const params = useParams();
  return <LiveControlView sessionId={params.id} />;
}
