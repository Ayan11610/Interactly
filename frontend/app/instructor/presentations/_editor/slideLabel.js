// File: frontend/app/instructor/presentations/_editor/slideLabel.js
// Purpose: The name shown for a slide in the slide list and the pop-ups.
// Screens: IS-04 Presentation Editor

// Returns the slide's own title, or the activity's name, or a fallback name
export function slideLabel(slide) {
  if (slide.title) {
    return slide.title;
  }
  if (slide.slideType === "activity" && slide.activity) {
    return slide.activity.title;
  }
  if (slide.slideType === "pdf_page") {
    return "Page " + slide.content;
  }
  return "Untitled slide";
}
