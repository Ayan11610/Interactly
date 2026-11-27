// File: frontend/app/projector/_projector/ProjectorMessage.js
// Purpose: A big title with one line under it, for the projector's in-between moments:
//          loading, starting soon, paused and ended.
// Source: docs/design/screens/LC-02.dc.html (type sizes)
// Screens: LC-02 Live Presentation Screen

import styles from "./Projector.module.css";

// title is the big line; text is optional
export default function ProjectorMessage({ title, text }) {
  return (
    <div className={styles.message}>
      <h1 className={styles.messageTitle}>{title}</h1>
      {text && <p className={styles.messageText}>{text}</p>}
    </div>
  );
}
