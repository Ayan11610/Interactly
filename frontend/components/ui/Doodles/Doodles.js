// File: frontend/components/ui/Doodles/Doodles.js
// Purpose: Hand-drawn decorations used on the public pages (spiral, star, lightning bolt),
//          the monitor drawing of the empty and error states, and the SVG filter that
//          gives them their rough pencil edge.
// Screens: PUB-01, PUB-02, PUB-03; ST-11, ST-12, ERR-08 (monitor)

import styles from "./Doodles.module.css";

// Joins the doodle's own classes with the position class passed in by the page
function joinClasses(ownClass, className) {
  if (className) {
    return ownClass + " " + className;
  }
  return ownClass;
}

// Hidden SVG that defines the "rough" filter. Render it once per page.
export function RoughFilter() {
  return (
    <svg width="0" height="0" className={styles.filterHolder} aria-hidden="true">
      <filter id="rough">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
        <feDisplacementMap in="SourceGraphic" scale="3" />
      </filter>
    </svg>
  );
}

// Big wiggling spiral. className sets where it sits on the page.
export function SpiralDoodle({ size = 240, className }) {
  return (
    <svg width={size} height={size} viewBox="0 0 170 170" className={joinClasses(styles.spiral, className)} aria-hidden="true">
      <path
        className={styles.stroke}
        d="M85 85 m0 -6 a6 6 0 1 1 -6 8 a14 14 0 1 1 20 -14 a24 24 0 1 1 -34 22 a36 36 0 1 1 50 -36 a48 48 0 1 1 -66 50 a60 60 0 1 1 84 -64"
      />
    </svg>
  );
}

// Wiggling peach star. className sets where it sits on the page.
export function StarDoodle({ size = 56, className }) {
  const starPath = "M48 10 L57 36 L86 37 L62 54 L71 83 L48 66 L24 84 L33 55 L9 38 L38 36 Z";
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" className={joinClasses(styles.star, className)} aria-hidden="true">
      <path className={styles.starFill} d={starPath} transform="translate(5 5)" />
      <path className={styles.starStroke} d={starPath} />
    </svg>
  );
}

// Lime lightning bolt. width sets its size (height follows); className sets where it sits.
export function BoltDoodle({ width = 44, className }) {
  const boltPath = "M18 3 L5 25 H15 L11 43 L26 18 H16 Z";
  return (
    <svg width={width} height={width * 1.5} viewBox="0 0 30 46" className={joinClasses(styles.bolt, className)} aria-hidden="true">
      <path className={styles.boltFill} d={boltPath} transform="translate(2 2)" />
      <path className={styles.boltStroke} d={boltPath} />
    </svg>
  );
}

// Wiggling lemon monitor with two text lines, shown above empty and error messages.
// Unlike the other doodles it sits in the normal page flow.
export function MonitorDoodle({ size = 150 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 170 170" className={styles.monitor} aria-hidden="true">
      <rect className={styles.monitorFill} x="30" y="40" width="110" height="74" rx="3" transform="translate(5 4)" />
      <rect className={styles.stroke} x="30" y="40" width="110" height="74" rx="3" />
      <path className={styles.stroke} d="M85 114 V136 M60 136 H110" />
      <path className={styles.monitorLines} d="M50 62 H98 M50 80 H86" />
    </svg>
  );
}
