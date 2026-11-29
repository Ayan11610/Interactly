// File: frontend/components/feedback/ErrorPage/ErrorPage.js
// Purpose: The one full-page error layout: logo and screen code on top, the floating doodles,
//          a wiggling drawing, a title, a line of text, an optional handwritten note and the
//          buttons. Every full-page error screen uses it and only changes the words.
// Source: docs/design/screens/ERR-01.html (layout), ERR-03, ERR-06, ERR-18
// Screens: ERR-01 Page Not Found, ERR-06 Unexpected Error, ERR-18 Reset Link Expired

import Logo from "@/components/ui/Logo/Logo";
import ErrorDrawing from "@/components/feedback/ErrorDrawing/ErrorDrawing";
import { RoughFilter, SpiralDoodle, StarDoodle, BoltDoodle } from "@/components/ui/Doodles/Doodles";
import styles from "./ErrorPage.module.css";

// screenId e.g. "ERR-01"; drawing is an ErrorDrawing name; children are the buttons
export default function ErrorPage({ screenId, drawing, title, text, handNote, children }) {
  return (
    <div className={styles.page}>
      <RoughFilter />
      <header className={styles.header}>
        <Logo size={30} />
        <span className={styles.screenCode}>{screenId}</span>
      </header>
      <SpiralDoodle size={220} className={styles.spiral} />
      <StarDoodle size={46} className={styles.star} />
      <BoltDoodle width={30} className={styles.bolt} />
      <main className={styles.main}>
        <ErrorDrawing name={drawing} />
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.text}>{text}</p>
        {handNote && <p className={styles.handNote}>{handNote}</p>}
        <div className={styles.actions}>{children}</div>
      </main>
    </div>
  );
}
