// File: frontend/app/instructor/presentations/_editor/PdfSlide.js
// Purpose: A page of the uploaded PDF on the editor canvas, shown with the browser's own
//          PDF viewer (no extra package). The page number is kept in the slide's content.
// Screens: IS-04 Presentation Editor

import Skeleton from "@/components/ui/Skeleton/Skeleton";
import styles from "./Canvas.module.css";

// slide is the open PDF page slide; pdfUrl is the signed link (null while it loads)
export default function PdfSlide({ slide, pdfUrl }) {
  if (!pdfUrl) {
    return <Skeleton height="100%" />;
  }

  // #page picks the page; the other options hide the viewer's own toolbar and side panel
  const src = pdfUrl + "#page=" + slide.content + "&toolbar=0&navpanes=0&view=Fit";

  return (
    <div className={styles.pdfSlide}>
      <iframe key={slide.id} src={src} title={"PDF page " + slide.content} className={styles.pdfFrame} />
    </div>
  );
}
