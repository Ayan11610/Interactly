// File: frontend/app/instructor/sessions/_details/SessionDetailsView.js
// Purpose: Session Details: header with the status buttons, About this session, the
//          activities and the Right now / Share cards. Shared by SM-04 and SM-08 (same design).
//          Starting goes straight to live control, which shows the ST-35 "You're live" toast;
//          ending shows ST-36 "Session ended".
//          The Connected / Waiting numbers update live (Socket.IO).
// Source: docs/design/screens/SM-04.html, SM-08.html, ST-35.html, ST-36.html
// Screens: SM-04 Session Overview, SM-08 Session Details, ST-35, ST-36, ERR-08

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import ErrorState from "@/components/feedback/ErrorState/ErrorState";
import Alert from "@/components/ui/Alert/Alert";
import Toast from "@/components/ui/Toast/Toast";
import { useApiData } from "@/hooks/useApiData";
import { useHostUpdates } from "@/hooks/useHostUpdates";
import { fetchSession } from "@/services/sessionService";
import BackLink from "@/components/ui/BackLink/BackLink";
import SessionActions from "./SessionActions";
import AboutCard from "./AboutCard";
import ActivitiesCard from "./ActivitiesCard";
import SideCards from "./SideCards";
import columns from "@/styles/columns.module.css";

// Returns { title, text } for the toast after an action, or null for none
function toastFor(action, session) {
  if (action === "end") {
    return { title: "Session ended", text: "It is now in Completed sessions" };
  }
  return null;
}

// screenId and eyebrow are "SM-08 Session Details" or "SM-04 Session Overview"
export default function SessionDetailsView({ sessionId, screenId, eyebrow }) {
  const router = useRouter();
  const { data, error, errorStatus, retry, refresh, setData } = useApiData((token) => fetchSession(token, sessionId), sessionId);
  useHostUpdates(sessionId, refresh);
  const [toast, setToast] = useState(null);
  const [actionError, setActionError] = useState("");

  if (error) {
    return <ErrorState title="This session didn't load" text={error} onRetry={retry} status={errorStatus} />;
  }
  if (!data) {
    return <Skeleton height={420} />;
  }

  // Keeps the updated session and shows the matching toast. After Start the instructor is
  // taken straight to live control, so running the session happens on one page.
  function handleChanged(updated, action) {
    setActionError("");
    if (action === "start") {
      router.push("/instructor/live-control/" + updated.id + "?started=1");
      return;
    }
    setData({ ...updated, joinQr: data.joinQr });
    setToast(toastFor(action, updated));
  }

  const actions = <SessionActions session={data} onChanged={handleChanged} onError={setActionError} />;

  return (
    <>
      <PageHeader screenId={screenId} eyebrow={eyebrow} title={data.title} actions={actions} />
      <BackLink href="/instructor/sessions">Sessions</BackLink>
      {actionError && <Alert tone="error" title="That didn't work">{actionError}</Alert>}
      <div className={columns.columns}>
        <div className={columns.wide}>
          <AboutCard session={data} />
          <ActivitiesCard presentationId={data.presentationId} />
        </div>
        <div className={columns.narrow}>
          <SideCards session={data} />
        </div>
      </div>
      {toast && <Toast title={toast.title} text={toast.text} onClose={() => setToast(null)} />}
    </>
  );
}
