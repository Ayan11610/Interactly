// File: frontend/app/instructor/sessions/_sessions/JoiningCard.js
// Purpose: The "Joining" card: how people get in. "Code or link" works; University login and
//          Invite list are greyed out "Coming soon" (owner decision, step 6). The two switches
//          are "Ask for names" (access mode code_names) and "Waiting room" (requires approval).
// Source: docs/design/screens/SM-02.html ("Joining")
// Screens: SM-02 Create Session, SM-03 Edit Session Details

import Card from "@/components/Card/Card";
import Toggle from "@/components/Toggle/Toggle";
import { formatJoinCode } from "@/services/sessionFormat";
import choice from "../../presentations/_presentations/StartFrom.module.css";
import shared from "../../presentations/_presentations/Presentations.module.css";
import styles from "./Sessions.module.css";

// sessionCode is shown once the session exists (SM-03); askNames and waitingRoom are the switches
export default function JoiningCard({ sessionCode, askNames, onAskNames, waitingRoom, onWaitingRoom }) {
  let codeText = "Anyone with the code";
  if (sessionCode) {
    codeText = "Anyone with code " + formatJoinCode(sessionCode);
  }

  return (
    <Card>
      <h3 className={shared.panelTitle}>Joining</h3>
      <div className={choice.options}>
        <button type="button" className={choice.option} aria-pressed="true">
          <span className={choice.optionTitle}>Code or link</span>
          <span className={choice.optionText}>{codeText}</span>
        </button>
        <button type="button" className={choice.option} aria-pressed="false" disabled>
          <span className={choice.optionTitle}>University login</span>
          <span className={choice.optionText}>Coming soon</span>
        </button>
        <button type="button" className={choice.option} aria-pressed="false" disabled>
          <span className={choice.optionTitle}>Invite list</span>
          <span className={choice.optionText}>Coming soon</span>
        </button>
      </div>
      <div className={styles.toggles}>
        <Toggle label="Ask for names" description="Shown on leaderboards" checked={askNames} onChange={onAskNames} />
        <Toggle
          label="Waiting room"
          description="You admit people before it starts"
          checked={waitingRoom}
          onChange={onWaitingRoom}
        />
      </div>
    </Card>
  );
}
