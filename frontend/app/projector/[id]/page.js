// File: frontend/app/projector/[id]/page.js
// Purpose: Projector page (route "/projector/<session id>"), opened from the control panel.
// Screens: LC-02 Live Presentation Screen

"use client";

import { useParams } from "next/navigation";
import ProjectorView from "../_projector/ProjectorView";

// Reads the session id from the URL and shows the projector
export default function ProjectorPage() {
  const params = useParams();
  return <ProjectorView sessionId={params.id} />;
}
