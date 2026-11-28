// File: frontend/app/instructor/sessions/_details/SideCards.js
// Purpose: The right column of Session Details: "Right now" (connected and waiting counts,
//          with a link to the participant list) and "Share" (the join code, the join link and
//          a link to the access page) with the join QR code. The design's "Questions" count
//          is left out: Q&A is not in phase 1.
// Source: docs/design/screens/SM-08.html ("Right now", "Share")
// Screens: SM-04, SM-08

import Link from "next/link";
import Card from "@/components/Card/Card";
import StatCard from "@/components/StatCard/StatCard";
import QrCode from "@/components/QrCode/QrCode";
import { formatJoinCode } from "@/services/sessionFormat";
import shared from "../../presentations/_presentations/Presentations.module.css";
import styles from "./Details.module.css";

// session is the loaded session
export default function SideCards({ session }) {
  const base = "/instructor/sessions/" + session.id;
  return (
    <div className={styles.side}>
      <Card className={shared.panel}>
        <h4 className={shared.panelTitle}>Right now</h4>
        <div className={styles.counts}>
          <StatCard label="Connected" value={session.connectedCount} swatch="var(--answer-c)" />
          <StatCard label="Waiting" value={session.waitingCount} swatch="var(--answer-a)" />
        </div>
        <Link href={base + "/participants"} className={shared.panelLink}>
          See participants
        </Link>
      </Card>
      <Card className={shared.panel}>
        <h4 className={shared.panelTitle}>Share</h4>
        <div className={styles.qrCentre}>
          <QrCode svg={session.joinQr} code={session.sessionCode} />
        </div>
        <span className={styles.bigCode}>{formatJoinCode(session.sessionCode)}</span>
        <span className={styles.link}>{session.joinLink}</span>
        <Link href={base + "/access"} className={shared.panelLink}>
          Access details
        </Link>
      </Card>
    </div>
  );
}
