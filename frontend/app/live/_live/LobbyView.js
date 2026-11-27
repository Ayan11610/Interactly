// File: frontend/app/live/_live/LobbyView.js
// Purpose: The participant's phone after joining. Loads the lobby, then follows live changes:
//          the waiting room (SM-15) until the host admits them, the lobby (SM-14), the paused
//          message, "This session has ended" (SM-17) and "removed" (SM-24 wording).
//          Activities appear here in step 8.
// Source: docs/design/screens/SM-14.html, SM-15.html, SM-17.html
// Screens: SM-14, SM-15, SM-17, SM-24, ERR-08
// Diagram: state machine (Participant Session: Verified -> Waiting for Activity)

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo/Logo";
import Toast from "@/components/Toast/Toast";
import PhoneScreen from "@/components/PhoneScreen/PhoneScreen";
import AppLoader from "@/components/AppLoader/AppLoader";
import ErrorState from "@/components/ErrorState/ErrorState";
import { useAuth } from "@/hooks/useAuth";
import { useApiData } from "@/hooks/useApiData";
import { fetchLobby } from "@/services/joinService";
import JoinProblem from "../../join/_join/JoinProblem";
import { problemScreen, endedScreen } from "../../join/_join/problemScreens";
import LobbyHeader from "./LobbyHeader";
import PeopleRow from "./PeopleRow";
import BubbleGame from "./BubbleGame";
import { lobbyWords } from "./lobbyWords";
import { useLobbySocket } from "./useLobbySocket";
import styles from "./Lobby.module.css";

// sessionId comes from the URL
export default function LobbyView({ sessionId }) {
  const router = useRouter();
  const { session } = useAuth();
  const token = session ? session.access_token : "";
  const { data, error, retry } = useApiData((loginToken) => fetchLobby(loginToken, sessionId), sessionId);
  const live = useLobbySocket(token, sessionId);
  const [showJoined, setShowJoined] = useState(true);

  if (error) {
    return <ErrorState title="The session didn't load" text={error} onRetry={retry} homeHref="/join" />;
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
    return <JoinProblem screen={endedScreen(data.session.title)} />;
  }
  if (myStatus === "removed" || myStatus === "left") {
    return <JoinProblem screen={problemScreen("blocked", {}, { reset: backToJoin, retry: backToJoin })} />;
  }

  const words = lobbyWords(myStatus, sessionStatus);
  return (
    <PhoneScreen header={<LobbyHeader session={data.session} status={sessionStatus} />}>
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
