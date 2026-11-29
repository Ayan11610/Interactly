// File: frontend/components/feedback/JoinProblem/JoinProblem.js
// Purpose: The one shared "you can't get in" / "it's over" phone screen: drawing, title, text,
//          an optional handwritten note and up to two big buttons. Every screen from SM-19 to
//          SM-25 (except SM-20) and SM-17 uses it and only changes the words. The designs draw
//          a different picture on each; the shared monitor drawing is used for all of them.
//          The connection screens (ERR-23 to ERR-25) pass their own drawing name.
// Source: docs/design/screens/SM-17.html, SM-19.html, SM-21.html to SM-25.html
// Screens: SM-17, SM-19, SM-21, SM-22, SM-23, SM-24, SM-25, ERR-23, ERR-24, ERR-25

import Button from "@/components/ui/Button/Button";
import PhoneScreen from "@/components/layout/PhoneScreen/PhoneScreen";
import { MonitorDoodle } from "@/components/ui/Doodles/Doodles";
import ErrorDrawing from "@/components/feedback/ErrorDrawing/ErrorDrawing";
import JoinHeader from "@/components/layout/JoinHeader/JoinHeader";
import styles from "./JoinProblem.module.css";

// Draws one footer button from { label, href, onClick, disabled }
function FooterButton({ action, variant }) {
  if (!action) {
    return null;
  }
  let title = undefined;
  if (action.disabled) {
    title = "Coming soon";
  }
  return (
    <Button variant={variant} size="lg" block href={action.href} onClick={action.onClick} disabled={action.disabled} title={title}>
      {action.label}
    </Button>
  );
}

// screen = { screenId, title, text, handNote, primary, secondary, drawing (optional) }
export default function JoinProblem({ screen }) {
  const footer = (
    <>
      <FooterButton action={screen.primary} variant="primary" />
      <FooterButton action={screen.secondary} variant="secondary" />
    </>
  );

  return (
    <PhoneScreen header={<JoinHeader screenId={screen.screenId} />} footer={footer} centered>
      <div className={styles.drawing}>
        {screen.drawing ? <ErrorDrawing name={screen.drawing} size={170} /> : <MonitorDoodle size={170} />}
      </div>
      <h1 className={styles.problemTitle}>{screen.title}</h1>
      <p className={styles.problemText}>{screen.text}</p>
      {screen.handNote && <p className={styles.handNote}>{screen.handNote}</p>}
    </PhoneScreen>
  );
}
