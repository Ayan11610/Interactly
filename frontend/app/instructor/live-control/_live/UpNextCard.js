// File: frontend/app/instructor/live-control/_live/UpNextCard.js
// Purpose: The "Up next" card: which slide Next will show, or that this is the last one.
// Source: docs/design/screens/LC-01.dc.html (Up next card)
// Screens: LC-01, LC-03

import Card from "@/components/Card/Card";
import { slideLabel } from "@/app/instructor/presentations/_editor/slideLabel";
import styles from "./LiveControl.module.css";

// next is the slide after the current one, or undefined at the end
export default function UpNextCard({ next }) {
  let text = "This is the last slide";
  if (next) {
    text = "Slide " + next.order + " · " + slideLabel(next);
  }

  return (
    <Card>
      <h3 className={styles.cardTitle}>Up next</h3>
      <p className={styles.upNext}>{text}</p>
    </Card>
  );
}
