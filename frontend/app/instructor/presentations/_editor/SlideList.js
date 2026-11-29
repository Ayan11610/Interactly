// File: frontend/app/instructor/presentations/_editor/SlideList.js
// Purpose: The numbered slide list on the left of the editor. Clicking a slide opens it.
//          Slides are moved by dragging them (the drag handle from the design) or, from the
//          keyboard, with Alt + Arrow up / Arrow down. "Add slide" opens the add pop-up.
// Source: docs/design/screens/IS-04.html (aside "Slides")
// Screens: IS-04 Presentation Editor
// Diagram: class diagram (Slide.reorderSlide(newOrder))

"use client";

import Card from "@/components/ui/Card/Card";
import Button from "@/components/ui/Button/Button";
import Icon from "@/components/ui/Icon/Icon";
import { slideLabel } from "@/utils/slideLabel";
import styles from "./Editor.module.css";

// slides in order; selectedId is the open slide; onSelect(id), onMove(id, newOrder), onAdd()
export default function SlideList({ slides, selectedId, onSelect, onMove, onAdd }) {
  // Remembers which slide is being dragged, inside the drag itself
  function handleDragStart(event, slide) {
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", String(slide.id));
  }

  // Drops the dragged slide onto the position of the slide it was dropped on
  function handleDrop(event, slide) {
    event.preventDefault();
    const draggedId = Number(event.dataTransfer.getData("text/plain"));
    if (draggedId && draggedId !== slide.id) {
      onMove(draggedId, slide.order);
    }
  }

  // Alt + Arrow up / down moves the focused slide one place
  function handleKeyDown(event, slide) {
    if (!event.altKey) {
      return;
    }
    if (event.key === "ArrowUp" && slide.order > 1) {
      event.preventDefault();
      onMove(slide.id, slide.order - 1);
    }
    if (event.key === "ArrowDown" && slide.order < slides.length) {
      event.preventDefault();
      onMove(slide.id, slide.order + 1);
    }
  }

  return (
    <aside aria-label="Slides" className={styles.slidesColumn}>
      <Card className={styles.slidesCard}>
        <ol className={styles.slideList}>
          {slides.map((slide) => (
            <li key={slide.id}>
              <button
                type="button"
                className={styles.slideItem}
                aria-current={slide.id === selectedId ? "true" : undefined}
                aria-description="Alt and arrow keys move this slide"
                draggable
                onClick={() => onSelect(slide.id)}
                onKeyDown={(event) => handleKeyDown(event, slide)}
                onDragStart={(event) => handleDragStart(event, slide)}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => handleDrop(event, slide)}
              >
                <span className={styles.slideNumber}>{slide.order}</span>
                <span className={styles.slideName}>{slideLabel(slide)}</span>
                <Icon name="drag-handle" size={18} />
              </button>
            </li>
          ))}
        </ol>
        <Button icon="plus" block className={styles.addButton} onClick={onAdd}>
          Add slide
        </Button>
      </Card>
    </aside>
  );
}
