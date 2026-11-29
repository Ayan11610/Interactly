// File: frontend/app/(participant)/live/_live/LobbyView.js
// Purpose: The participant's phone after joining. Loads the lobby, then follows live changes:
//          the waiting room (SM-15) until the host admits them, the lobby (SM-14), the paused
//          message, "This session has ended" (SM-17) and "removed" (SM-24 wording).
//          When the host starts an activity, the phone switches to it (PhoneActivity) until
//          the participant taps "Back to session" on the results.
// Source: docs/design/screens/SM-14.html, SM-15.html, SM-17.html
// Screens: SM-14, SM-15, SM-17, SM-24, ERR-08, ERR-22 to ERR-24, CAS-02, POL-05 to POL-08, TF-05 to TF-08,
//          QZ-05 to QZ-08
// Diagram: state machine (Participant Session: Verified -> Waiting for Activity)

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Logo from "@/components/ui/Logo/Logo";
import Toast from "@/components/ui/Toast/Toast";
import PhoneScreen from "@/components/layout/PhoneScreen/PhoneScreen";
import AppLoader from "@/components/layout/AppLoader/AppLoader";
import ErrorState from "@/components/feedback/ErrorState/ErrorState";
import ConnectionBanner from "@/components/feedback/ConnectionBanner/ConnectionBanner";
import { useAuth } from "@/hooks/useAuth";
import { useApiData } from "@/hooks/useApiData";
import { fetchLobby, fetchMyActivity } from "@/services/joinService";
import JoinProblem from "@/components/feedback/JoinProblem/JoinProblem";
import { problemScreen, endedScreen } from "@/components/feedback/JoinProblem/problemScreens";
import PhoneActivity from "../_activity/PhoneActivity";
import LobbyHeader from "./LobbyHeader";
import PeopleRow from "./PeopleRow";
import BubbleGame from "./BubbleGame";
import { lobbyWords } from "./lobbyWords";
import { useLobbySocket } from "./useLobbySocket";
import { reconnectFailedScreen, outOfSyncScreen } from "./connectionScreens";
import styles from "./Lobby.module.css";

// sessionId comes from the URL
export default function LobbyView({ sessionId }) {
  const router = useRouter();
  const { session } = useAuth();
  const token = session ? session.access_token : "";
  const { data, error, errorStatus, retry } = useApiData((loginToken) => fetchLobby(loginToken, sessionId), sessionId);
  const live = useLobbySocket(token, sessionId);
  const [showJoined, setShowJoined] = useState(true);
  // Reloads when the socket says the activity changed, or when the host lets this person in
  const activityKey = sessionId + ":" + live.activityTick + ":" + live.myStatus;
  const mine = useApiData((loginToken) => fetchMyActivity(loginToken, sessionId), activityKey);
  const [doneRun, setDoneRun] = useState("");

  if (error) {
    return <ErrorState title="The session didn't load" text={error} onRetry={retry} status={errorStatus} homeHref="/join" />;
  }
  if (!data) {
    return <AppLoader message="Getting you in…" />;
  }

  // Live values win over what was loaded first
  const people = live.people || data.people;
  const sessionStatus = live.sessionStatus || data.session.status;
  const myStatus = live.myStatus || data.participant.connectionStatus;
  const backToJoin = () => router.push("/join");

  if (sessionStatus === "ended") {
    return <JoinProblem screen={endedScreen(data.session.title, sessionId)} />;
  }
  if (myStatus === "removed" || myStatus === "left") {
    return <JoinProblem screen={problemScreen("blocked", {}, { reset: backToJoin, retry: backToJoin })} />;
  }
  if (live.connection === "failed") {
    return <JoinProblem screen={reconnectFailedScreen(live.reconnect, backToJoin)} />;
  }
  if (mine.error && myStatus !== "waiting") {
    return <JoinProblem screen={outOfSyncScreen(mine.retry, backToJoin)} />;
  }

  // The lobby header, with the "Connection lost" banner above it while reconnecting
  const header = (
    <>
      {live.connection === "lost" && <ConnectionBanner onRetry={live.reconnect} />}
      <LobbyHeader session={data.session} status={sessionStatus} />
    </>
  );

  // The activity on screen, unless this participant already went back from its results
  const activity = mine.data && mine.data.activity && myStatus !== "waiting" ? mine.data : null;
  let runKey = "";
  if (activity) {
    runKey = activity.activity.id + ":" + activity.control.startedAt;
  }
  if (activity && runKey !== doneRun) {
    return (
      <PhoneScreen header={header}>
        <PhoneActivity sessionId={sessionId} mine={activity} onAnswered={mine.refresh} onDone={() => setDoneRun(runKey)} />
      </PhoneScreen>
    );
  }

  const words = lobbyWords(myStatus, sessionStatus);
  return (
    <PhoneScreen header={header}>
      <div className={styles.lobby}>
        <div className={styles.mascot} aria-hidden="true">
          <Logo size={120} markOnly />
        </div>
        <div className={styles.words}>
          <h1 className={styles.title}>{words.title}</h1>
          <p className={styles.text}>{words.text}</p>
        </div>
        {myStatus !== "waiting" && <PeopleRow people={people} />}
        <BubbleGame />
      </div>
      {showJoined && myStatus !== "waiting" && (
        <Toast title={"You joined " + data.session.title} onClose={() => setShowJoined(false)} />
      )}
    </PhoneScreen>
  );
}
