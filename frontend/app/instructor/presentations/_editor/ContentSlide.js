// File: frontend/app/instructor/presentations/_editor/ContentSlide.js
// Purpose: A text slide on the editor canvas: a big title and the slide text, both typed
//          straight onto the slide (as in the design). A change is saved when the box loses focus.
// Source: docs/design/screens/IS-04.html (slide canvas)
// Screens: IS-04 Presentation Editor
// Diagram: class diagram (Slide.changeTitle(title), Slide.updateContent(content))

"use client";

import { useState } from "react";
import styles from "./Canvas.module.css";

// The same limits as the backend (server/services/slides/validateContent.js)
const maxTitleLength = 120;
const maxContentLength = 2000;

// slide is the open slide; onSave({ title } or { content }) sends one changed field.
// The backend writes only the field that was sent, so the two saves never clash.
export default function ContentSlide({ slide, onSave }) {
  const [title, setTitle] = useState(slide.title || "");
  const [content, setContent] = useState(slide.content || "");

  // Saves the title if it changed
  function saveTitle() {
    if (title.trim() !== (slide.title || "")) {
      onSave({ title: title });
    }
  }

  // Saves the text if it changed
  function saveContent() {
    if (content.trim() !== (slide.content || "")) {
      onSave({ content: content });
    }
  }

  return (
    <div className={styles.slide}>
      <input
        className={styles.titleInput}
        aria-label="Slide title"
        placeholder="Slide title"
        maxLength={maxTitleLength}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onBlur={saveTitle}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.target.blur();
          }
        }}
      />
      <textarea
        className={styles.textInput}
        aria-label="Slide text"
        placeholder="Type the slide text"
        maxLength={maxContentLength}
        value={content}
        onChange={(e) => setContent(e.target.value)}
        onBlur={saveContent}
      />
    </div>
  );
}
