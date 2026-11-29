// File: frontend/components/session/QrCode/QrCode.js
// Purpose: Shows a session's join QR code. The SVG picture is made by our own backend
//          (server/utils/makeQrSvg.js) from the join link, so it is safe to place on the page.
//          Scanning it with a phone camera opens the join page with the code filled in.
// Source: docs/design/screens/SM-08.html, SM-10.html, LC-02.dc.html (QR code)
// Screens: SM-04, SM-08, SM-10, LC-02

import styles from "./QrCode.module.css";

// svg is the SVG text; code is the 6-digit join code (for screen readers); size in px or em
export default function QrCode({ svg, code, size = 140 }) {
  if (!svg) {
    return null;
  }
  return (
    <div
      className={styles.qr}
      style={{ width: size, height: size }}
      role="img"
      aria-label={"QR code for session " + code}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
