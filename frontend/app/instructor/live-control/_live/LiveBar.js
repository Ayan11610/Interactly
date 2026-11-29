// File: frontend/app/instructor/live-control/_live/LiveBar.js
// Purpose: The bar across the top of the control panel: live / paused chip, session title,
//          join code, people connected, running clock, and Previous / Pause / Next / End.
// Source: docs/design/screens/LC-01.dc.html, LC-03.dc.html (live bar)
// Screens: LC-01, LC-03, POP-07 (End), POP-08 (Pause)

import Badge from "@/components/ui/Badge/Badge";
import Button from "@/components/ui/Button/Button";
import Card from "@/components/ui/Card/Card";
import Icon from "@/components/ui/Icon/Icon";
import { formatJoinCode } from "@/utils/sessionFormat";
import ElapsedTimer from "./ElapsedTimer";
import styles from "./LiveControl.module.css";

// live is the hook's data; index is the slide on screen; busy greys the buttons out
export default function LiveBar({ live, index, busy, onPrevious, onNext, onPause, onResume, onEnd }) {
  const session = live.session;
  const paused = session.status === "paused";
  const isFirst = index <= 0;
  const isLast = index >= live.slides.length - 1;

  return (
    <Card raised className={styles.bar}>
      {paused ? <Badge tone="lemon">Paused</Badge> : <Badge tone="mint" live>You’re live</Badge>}
      <span className={styles.barTitle}>{session.title}</span>
      <span className={styles.code}>{formatJoinCode(session.sessionCode)}</span>
      <span className={styles.people} aria-label={session.connectedCount + " people connected"}>
        <Icon name="participants" />
        {session.connectedCount}
      </span>
      <span className={styles.spacer} />
      <ElapsedTimer startTime={session.startTime} />
      <Button icon="previous" size="md" onClick={onPrevious} disabled={busy || isFirst}>
        Previous
      </Button>
      {paused ? (
        <Button icon="play" size="md" onClick={onResume} disabled={busy}>
          Resume
        </Button>
      ) : (
        <Button icon="pause" size="md" onClick={onPause}>
          Pause
        </Button>
      )}
      <Button icon="next" size="md" variant="primary" onClick={onNext} disabled={busy || isLast}>
        Next
      </Button>
      <Button icon="stop" size="md" onClick={onEnd}>
        End
      </Button>
    </Card>
  );
}
