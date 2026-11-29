// File: frontend/app/instructor/presentations/_editor/PresentationEditor.js
// Purpose: The Presentation Editor: toolbar, slide list, the open slide and its settings.
//          Every change (add, rename, move, delete) is sent straight away; the backend
//          sends back the whole slide list, which replaces the one on screen.
// Source: docs/design/screens/IS-04.html
// Screens: IS-04 Presentation Editor, IS-22 (Delete presentation)
// Diagram: sequence 5.5.6 (getSlides() -> slideList, updatePresentation -> <<Content Saved>>)

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { fetchPdfUrl } from "@/services/presentationService";
import { addSlide, updateSlide, reorderSlide, deleteSlide } from "@/services/slideService";
import DeletePresentationDialog from "@/components/presentation/DeletePresentationDialog/DeletePresentationDialog";
import EditorToolbar from "./EditorToolbar";
import SlideList from "./SlideList";
import SlideCanvas from "./SlideCanvas";
import SlideSettings from "./SlideSettings";
import AddSlideDialog from "./AddSlideDialog";
import DeleteSlideDialog from "./DeleteSlideDialog";
import styles from "./Editor.module.css";

// Returns the id of the first slide, or null when there are no slides
function firstSlideId(slides) {
  if (slides.length === 0) {
    return null;
  }
  return slides[0].id;
}

// The presentation with up-to-date counts, for the IS-22 delete pop-up text
function withCounts(presentation, slides) {
  let activityCount = 0;
  for (const slide of slides) {
    if (slide.slideType === "activity") {
      activityCount = activityCount + 1;
    }
  }
  return { ...presentation, slideCount: slides.length, activityCount: activityCount };
}

// presentation and slides come from GET /api/presentations/:id
export default function PresentationEditor({ presentation, initialSlides }) {
  const router = useRouter();
  const { session } = useAuth();
  const token = session.access_token;
  const [slides, setSlides] = useState(initialSlides);
  const [selectedId, setSelectedId] = useState(firstSlideId(initialSlides));
  const [save, setSave] = useState({ status: "saved", savedAt: null, message: "" });
  const [dialog, setDialog] = useState("");
  const [pdfUrl, setPdfUrl] = useState(null);

  // Gets the signed PDF link once, if the presentation has a PDF
  useEffect(() => {
    if (presentation.hasPdf) {
      fetchPdfUrl(token, presentation.id)
        .then(setPdfUrl)
        .catch((err) => setSave({ status: "error", savedAt: null, message: err.message }));
    }
  }, [presentation.hasPdf, presentation.id, token]);

  // Runs one change against the backend and keeps the slide list it sends back.
  // Returns the new list, or null if the change failed.
  async function runChange(change) {
    setSave({ status: "saving", savedAt: save.savedAt, message: "" });
    try {
      const updated = await change();
      setSlides(updated);
      setSave({ status: "saved", savedAt: Date.now(), message: "" });
      return updated;
    } catch (err) {
      setSave({ status: "error", savedAt: save.savedAt, message: err.message });
      return null;
    }
  }

  // Adds a slide at the end and opens it
  async function handleAdd(fields) {
    setDialog("");
    const updated = await runChange(() => addSlide(token, presentation.id, fields));
    if (updated && updated.length > 0) {
      setSelectedId(updated[updated.length - 1].id);
    }
  }

  // Saves a new title or text for the open slide
  function handleSave(fields) {
    runChange(() => updateSlide(token, presentation.id, selectedId, fields));
  }

  // Moves a slide to a new position
  function handleMove(slideId, newOrder) {
    runChange(() => reorderSlide(token, presentation.id, slideId, newOrder));
  }

  // Deletes the open slide and opens the one that took its place
  async function handleDeleteSlide() {
    setDialog("");
    const index = slides.findIndex((slide) => slide.id === selectedId);
    const updated = await runChange(() => deleteSlide(token, presentation.id, selectedId));
    if (updated) {
      let next = null;
      if (updated.length > 0) {
        next = updated[Math.min(index, updated.length - 1)].id;
      }
      setSelectedId(next);
    }
  }

  const selected = slides.find((slide) => slide.id === selectedId) || null;

  return (
    <>
      <EditorToolbar presentationId={presentation.id} save={save} onDelete={() => setDialog("deletePresentation")} />
      <div className={styles.columns}>
        <SlideList slides={slides} selectedId={selectedId} onSelect={setSelectedId} onMove={handleMove} onAdd={() => setDialog("add")} />
        <SlideCanvas slide={selected} total={slides.length} pdfUrl={pdfUrl} onSave={handleSave} onAdd={() => setDialog("add")} />
        <SlideSettings key={selectedId} slide={selected} onSave={handleSave} onDelete={() => setDialog("deleteSlide")} />
      </div>
      {dialog === "add" && <AddSlideDialog onAdd={handleAdd} onClose={() => setDialog("")} />}
      {dialog === "deleteSlide" && selected && (
        <DeleteSlideDialog slide={selected} onConfirm={handleDeleteSlide} onClose={() => setDialog("")} />
      )}
      {dialog === "deletePresentation" && (
        <DeletePresentationDialog
          presentation={withCounts(presentation, slides)}
          onDeleted={() => router.push("/instructor/presentations/library")}
          onClose={() => setDialog("")}
        />
      )}
    </>
  );
}
