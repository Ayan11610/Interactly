// File: frontend/components/layout/PhoneScreen/PhoneScreen.js
// Purpose: The frame of every participant phone screen: a header, the main part and a white
//          footer with the big buttons near the thumb. On a laptop it stays phone-width in the
//          middle of the page.
// Source: docs/design/system/README.md (participant screens), docs/design/screens/SM-13.html
// Screens: SM-13 to SM-25 (participant side)

import styles from "./PhoneScreen.module.css";

// header and footer are optional; centered puts the main part in the middle (problem screens)
export default function PhoneScreen({ header, footer, centered = false, children }) {
  let mainClass = styles.main;
  if (centered) {
    mainClass = mainClass + " " + styles.centered;
  }
  return (
    <div className={styles.screen}>
      {header}
      <main className={mainClass}>{children}</main>
      {footer && <footer className={styles.footer}>{footer}</footer>}
    </div>
  );
}
