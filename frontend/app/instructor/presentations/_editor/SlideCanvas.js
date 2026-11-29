// File: frontend/app/instructor/presentations/_editor/SlideCanvas.js
// Purpose: The middle of the editor: the open slide drawn as a 16:9 slide, and
//          "Slide 9 of 12" under it. With no slides it shows the shared empty state.
// Source: docs/design/screens/IS-04.html (slide canvas)
// Screens: IS-04 Presentation Editor

import EmptyState from "@/components/feedback/EmptyState/EmptyState";
import ContentSlide from "./ContentSlide";
import ActivitySlide from "./ActivitySlide";
import PdfSlide from "./PdfSlide";
import styles from "./Canvas.module.css";

// slide is the open slide (null when there are none); total is the number of slides
export default function SlideCanvas({ slide, total, pdfUrl, onSave, onAdd }) {
  if (!slide) {
    return (
      <div className={styles.column}>
        <EmptyState
          title="No slides yet"
          text="Add a text slide or an activity from your bank."
          actionLabel="Add slide"
          onAction={onAdd}
        />
      </div>
    );
  }

  let body = null;
  if (slide.slideType === "content") {
    body = <ContentSlide key={slide.id} slide={slide} onSave={onSave} />;
  }
  if (slide.slideType === "activity") {
    body = <ActivitySlide slide={slide} />;
  }
  if (slide.slideType === "pdf_page") {
    body = <PdfSlide slide={slide} pdfUrl={pdfUrl} />;
  }

  return (
    <div className={styles.column}>
      <div className={styles.frame}>{body}</div>
      <span className={styles.position}>
        Slide {slide.order} of {total}
      </span>
    </div>
  );
}
