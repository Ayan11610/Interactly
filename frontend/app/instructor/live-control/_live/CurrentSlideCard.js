// File: frontend/app/instructor/live-control/_live/CurrentSlideCard.js
// Purpose: What the audience sees right now: a small copy of the projector, with the
//          "Open projector" button that opens LC-02 in a new tab (drag it to the projector).
//          The design shows live results here; those come with the activities.
// Source: docs/design/screens/LC-01.dc.html (current item card)
// Screens: LC-01 Live Presentation Control Panel

import Card from "@/components/ui/Card/Card";
import Button from "@/components/ui/Button/Button";
import SlideView from "@/components/presentation/SlideView/SlideView";
import styles from "./LiveControl.module.css";

// slide is on screen now; place is e.g. "Slide 3 of 12"; sessionId builds the projector link
export default function CurrentSlideCard({ slide, place, pdfUrl, sessionId }) {
  return (
    <Card>
      <div className={styles.cardHead}>
        <h3 className={styles.cardTitle}>On screen now</h3>
        <Button icon="presentation" size="md" href={"/projector/" + sessionId} target="_blank" rel="noopener">
          Open projector
        </Button>
      </div>
      <div className={styles.preview} data-theme="dark">
        <SlideView slide={slide} pdfUrl={pdfUrl} place={place} />
      </div>
    </Card>
  );
}
