// File: frontend/app/projector/_projector/ProjectorView.js
// Purpose: The big screen the audience sees: the join address and code at the top, the slide
//          on screen in the middle, and how many people are here. It follows the control panel
//          live (Socket.IO). A presentation clicker or the arrow keys also change slide.
//          On an activity slide it shows the activity (ProjectorActivity). The QR code on the
//          right opens the join page on a phone.
// Source: docs/design/screens/LC-02.dc.html
// Screens: LC-02 Live Presentation Screen, CAS-02, POL-07, TF-07, QZ-07

"use client";

import { useEffect, useState } from "react";
import Logo from "@/components/ui/Logo/Logo";
import QrCode from "@/components/session/QrCode/QrCode";
import SlideView from "@/components/presentation/SlideView/SlideView";
import { RoughFilter, SpiralDoodle, StarDoodle, BoltDoodle } from "@/components/ui/Doodles/Doodles";
import { useLiveControl } from "@/hooks/useLiveControl";
import { useSlideKeys } from "@/hooks/useSlideKeys";
import { formatJoinCode } from "@/utils/sessionFormat";
import ProjectorMessage from "./ProjectorMessage";
import ProjectorActivity from "./ProjectorActivity";
import styles from "./Projector.module.css";

// Returns "1 person here" or "26 people here"
function peopleText(count) {
  if (count === 1) {
    return "1 person here";
  }
  return count + " people here";
}

// sessionId comes from the URL
export default function ProjectorView({ sessionId }) {
  const control = useLiveControl(sessionId);
  const [joinAddress, setJoinAddress] = useState("");
  const live = control.data;
  const status = live ? live.session.status : "";
  useSlideKeys(status === "live" || status === "paused", control.goPrevious, control.goNext);

  // The address is this website's own, e.g. "interactly.app/join" (only known in the browser)
  useEffect(() => {
    setJoinAddress(window.location.host + "/join");
  }, []);

  let main = null;
  if (control.error) {
    main = <ProjectorMessage title="The projector didn't load" text={control.error} />;
  } else if (!live) {
    main = <ProjectorMessage title="Loading…" />;
  } else if (status === "scheduled") {
    main = <ProjectorMessage title="Starting soon" text="Get your phone ready and join with the code above." />;
  } else if (status === "ended") {
    main = <ProjectorMessage title="This session has ended" text="Thanks for taking part." />;
  } else if (live.activityRun) {
    main = <ProjectorActivity run={live.activityRun} />;
  } else {
    const slide = live.slides[control.index] || null;
    const place = "Slide " + (control.index + 1) + " of " + live.slides.length;
    main = <SlideView slide={slide} pdfUrl={control.pdfUrl} place={place} />;
  }

  return (
    <div className={styles.screen} data-theme="dark">
      <RoughFilter />
      <SpiralDoodle size={260} className={styles.spiral} />
      <StarDoodle size={70} className={styles.star} />
      <BoltDoodle width={44} className={styles.bolt} />

      <header className={styles.header}>
        <span className={styles.brand}>
          <Logo size={44} onDark />
        </span>
        {live && status !== "ended" && (
          <span className={styles.join}>
            Join at <strong>{joinAddress}</strong>
            <span className={styles.code}>{formatJoinCode(live.session.sessionCode)}</span>
          </span>
        )}
      </header>

      <div className={styles.body}>
        <main className={styles.main}>
          {main}
          {status === "paused" && (
            <div className={styles.paused}>
              <ProjectorMessage title="Paused" text="We'll be right back." />
            </div>
          )}
        </main>
        {live && status !== "ended" && (
          <aside className={styles.joinSide}>
            <QrCode svg={live.session.joinQr} code={live.session.sessionCode} size="11.5em" />
            <span>{peopleText(live.session.connectedCount)}</span>
          </aside>
        )}
      </div>
    </div>
  );
}
