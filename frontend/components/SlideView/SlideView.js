// File: frontend/components/SlideView/SlideView.js
// Purpose: Shows one slide as it appears live: a text slide (title and text), a page of the
//          uploaded PDF (the browser's own PDF viewer), or an activity slide (its type and
//          title). Sizes are in "em", so the page around it picks the scale: normal on the
//          control panel, very large on the projector.
// Source: docs/design/screens/LC-01.dc.html (current item), LC-02.dc.html (projector)
// Screens: LC-01, LC-02

import Skeleton from "@/components/Skeleton/Skeleton";
import { getActivityTypeLabel } from "@/services/activityTypes";
import { slideLabel } from "@/app/instructor/presentations/_editor/slideLabel";
import styles from "./SlideView.module.css";

// slide is the slide on screen (null if the presentation has none); pdfUrl is the signed
// PDF link (null while it loads); place is e.g. "Slide 3 of 12"
export default function SlideView({ slide, pdfUrl, place }) {
  if (!slide) {
    return (
      <div className={styles.slide}>
        <h2 className={styles.title}>This presentation has no slides</h2>
      </div>
    );
  }

  if (slide.slideType === "pdf_page") {
    if (!pdfUrl) {
      return <Skeleton height="100%" />;
    }
    // #page picks the page; the other options hide the viewer's toolbar and side panel
    const src = pdfUrl + "#page=" + slide.content + "&toolbar=0&navpanes=0&view=Fit";
    return <iframe key={slide.id} src={src} title={slideLabel(slide)} className={styles.pdf} />;
  }

  if (slide.slideType === "activity") {
    let type = "Activity";
    if (slide.activity) {
      type = getActivityTypeLabel(slide.activity.activityType);
    }
    return (
      <div className={styles.slide}>
        <span className={styles.eyebrow}>{place + " · " + type}</span>
        <h2 className={styles.title}>{slideLabel(slide)}</h2>
      </div>
    );
  }

  return (
    <div className={styles.slide}>
      <span className={styles.eyebrow}>{place}</span>
      <h2 className={styles.title}>{slideLabel(slide)}</h2>
      {slide.content && <p className={styles.text}>{slide.content}</p>}
    </div>
  );
}
