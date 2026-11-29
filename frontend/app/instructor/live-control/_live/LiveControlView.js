// File: frontend/app/instructor/live-control/_live/LiveControlView.js
// Purpose: The live control panel for one running session. It joins two designs on one page:
//          LC-01 (live bar, what is on screen, up next) and LC-03 (every slide as a tile).
//          Previous / Next, the tiles and the arrow keys move the projector. On an activity
//          slide the main card runs the activity (POL-04 / TF-04 / QZ-04). Below, the LC-07
//          Participants panel admits and removes people without leaving the page. The design's
//          Questions panel is left out: live Q&A is not in phase 1.
// Source: docs/design/screens/LC-01.dc.html, LC-03.dc.html, LC-07.dc.html
// Screens: LC-01, LC-03, LC-07, ST-35, POP-07, POP-08, POL-04, POL-07, TF-04, TF-07, QZ-04, QZ-07

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import ErrorState from "@/components/feedback/ErrorState/ErrorState";
import Alert from "@/components/ui/Alert/Alert";
import Toast from "@/components/ui/Toast/Toast";
import { useAuth } from "@/hooks/useAuth";
import { useLiveControl } from "@/hooks/useLiveControl";
import { useSlideKeys } from "@/hooks/useSlideKeys";
import { changeSessionStatus } from "@/services/sessionService";
import { downloadActivityCsv } from "@/services/liveService";
import { formatJoinCode } from "@/utils/sessionFormat";
import BackLink from "@/components/ui/BackLink/BackLink";
import SessionStatusDialog from "@/components/session/SessionStatusDialog/SessionStatusDialog";
import columns from "@/styles/columns.module.css";
import LiveBar from "./LiveBar";
import CurrentSlideCard from "./CurrentSlideCard";
import SlideGrid from "./SlideGrid";
import UpNextCard from "./UpNextCard";
import ActivityControlCard from "./ActivityControlCard";
import LatestAnswers from "./LatestAnswers";
import NotRunning from "./NotRunning";
import PeopleCard from "./PeopleCard";
import styles from "./LiveControl.module.css";

// sessionId comes from the URL
export default function LiveControlView({ sessionId }) {
  const router = useRouter();
  const { session: login } = useAuth();
  const control = useLiveControl(sessionId);
  const [dialog, setDialog] = useState("");
  const [statusError, setStatusError] = useState("");
  const [justStarted, setJustStarted] = useState(false);
  const live = control.data;
  const running = live && (live.session.status === "live" || live.session.status === "paused");
  useSlideKeys(running && !dialog, control.goPrevious, control.goNext);

  // Coming from "Start session" (?started=1) shows the ST-35 "You're live" toast once
  useEffect(() => {
    setJustStarted(new URLSearchParams(window.location.search).get("started") === "1");
  }, []);

  if (control.error) {
    return <ErrorState title="Live control didn't load" text={control.error} onRetry={control.retry} status={control.errorStatus} />;
  }
  if (!live) {
    return <Skeleton height={420} />;
  }
  if (!running) {
    return <NotRunning session={live.session} />;
  }

  // Resume needs no pop-up (POP-08 only asks before pausing)
  async function handleResume() {
    setStatusError("");
    try {
      const updated = await changeSessionStatus(login.access_token, live.session.id, "resume");
      control.setData({ ...live, session: updated });
    } catch (err) {
      setStatusError(err.message);
    }
  }

  // Downloads the answers to the activity on screen as a CSV file
  async function handleExport() {
    setStatusError("");
    try {
      await downloadActivityCsv(login.access_token, live.session.id);
    } catch (err) {
      setStatusError(err.message);
    }
  }

  // After Pause the page shows the new status; after End it goes back to the session's details
  function handleDone(updated) {
    const action = dialog;
    setDialog("");
    if (action === "end") {
      router.push("/instructor/sessions/" + live.session.id);
      return;
    }
    control.setData({ ...live, session: updated });
  }

  const slide = live.slides[control.index] || null;
  const place = "Slide " + (control.index + 1) + " of " + live.slides.length;
  const run = live.activityRun;

  return (
    <>
      <PageHeader screenId="LC-01" eyebrow="Live control" title="Live Presentation Control Panel" />
      <BackLink href={"/instructor/sessions/" + live.session.id}>Session details</BackLink>
      <LiveBar
        live={live}
        index={control.index}
        busy={control.busy}
        onPrevious={control.goPrevious}
        onNext={control.goNext}
        onPause={() => setDialog("pause")}
        onResume={handleResume}
        onEnd={() => setDialog("end")}
      />
      {control.moveError && <Alert tone="error" title="That didn't work">{control.moveError}</Alert>}
      {statusError && <Alert tone="error" title="That didn't work">{statusError}</Alert>}
      <div className={columns.columns}>
        <div className={columns.wide}>
          {run ? (
            <ActivityControlCard
              run={run}
              connected={live.session.connectedCount}
              busy={control.busy}
              onAction={control.runActivity}
              onExport={handleExport}
              projectorHref={"/projector/" + live.session.id}
            />
          ) : (
            <CurrentSlideCard slide={slide} place={place} pdfUrl={control.pdfUrl} sessionId={live.session.id} />
          )}
          <SlideGrid slides={live.slides} currentSlideId={live.currentSlideId} busy={control.busy} onPick={control.goTo} />
          <PeopleCard sessionId={live.session.id} changes={control.changes} />
        </div>
        <div className={columns.narrow + " " + styles.side}>
          {run && run.control.status !== "idle" && <LatestAnswers latest={run.results.latest} />}
          <UpNextCard next={live.slides[control.index + 1]} />
        </div>
      </div>
      {justStarted && (
        <Toast title="You’re live" text={"Students can join with code " + formatJoinCode(live.session.sessionCode)} onClose={() => setJustStarted(false)} />
      )}
      {dialog && <SessionStatusDialog action={dialog} session={live.session} onDone={handleDone} onClose={() => setDialog("")} />}
    </>
  );
}
