// File: frontend/app/(participant)/live/_live/LobbyHeader.js
// Purpose: The white bar at the top of the lobby: session title, "Hosted by ...", the join code
//          and the session's status chip.
// Source: docs/design/screens/SM-14.html (header)
// Screens: SM-14 Session Lobby, SM-15 Waiting for Session to Start

import Badge from "@/components/ui/Badge/Badge";
import { formatJoinCode } from "@/utils/sessionFormat";
import styles from "./LobbyHeader.module.css";

// session = { title, hostName, sessionCode }; status is the current session status
export default function LobbyHeader({ session, status }) {
  let badge = <Badge tone="mint" small live>Live</Badge>;
  if (status === "paused") {
    badge = <Badge tone="lemon" small>Paused</Badge>;
  }

  return (
    <header className={styles.header}>
      <div className={styles.headerText}>
        <span className={styles.sessionTitle}>{session.title}</span>
        {session.hostName && <span className={styles.host}>Hosted by {session.hostName}</span>}
      </div>
      <div className={styles.headerSide}>
        <span className={styles.code}>{formatJoinCode(session.sessionCode)}</span>
        {badge}
      </div>
    </header>
  );
}
