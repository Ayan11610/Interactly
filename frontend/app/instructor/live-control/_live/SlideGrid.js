// File: frontend/app/instructor/live-control/_live/SlideGrid.js
// Purpose: Every slide of the presentation as a small tile; clicking one puts it on the
//          projector. The slide on screen is highlighted.
// Source: docs/design/screens/LC-03.dc.html (Slides card)
// Screens: LC-03 Presentation Navigation Panel

import Card from "@/components/Card/Card";
import { slideLabel } from "@/app/instructor/presentations/_editor/slideLabel";
import styles from "./LiveControl.module.css";

// slides in order; currentSlideId is highlighted; onPick(slideId) moves to that slide
export default function SlideGrid({ slides, currentSlideId, busy, onPick }) {
  return (
    <Card>
      <h3 className={styles.cardTitle}>Slides</h3>
      <div className={styles.grid}>
        {slides.map((slide) => {
          const current = slide.id === currentSlideId;
          return (
            <button
              key={slide.id}
              type="button"
              className={current ? styles.tile + " " + styles.currentTile : styles.tile}
              aria-current={current ? "true" : undefined}
              aria-label={"Show slide " + slide.order + ": " + slideLabel(slide)}
              onClick={() => onPick(slide.id)}
              disabled={busy}
            >
              <span className={styles.tileNumber}>{slide.order}</span>
              <span className={styles.tileTitle}>{slideLabel(slide)}</span>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
