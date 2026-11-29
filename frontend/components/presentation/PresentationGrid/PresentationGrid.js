// File: frontend/components/presentation/PresentationGrid/PresentationGrid.js
// Purpose: A grid of presentation cards. Pressing a card's trash button opens the
//          IS-22 delete pop-up; after deleting, the page is told so it can update its list.
// Source: docs/design/screens/IS-01.html, IS-02.html (card grid)
// Screens: IS-01, IS-02, GEN-01 (Recent presentations), IS-22

"use client";

import { useState } from "react";
import PresentationCard from "@/components/presentation/PresentationCard/PresentationCard";
import DeletePresentationDialog from "../DeletePresentationDialog/DeletePresentationDialog";
import styles from "@/styles/page.module.css";

// presentations is the list to show; onDeleted(presentation) runs after one is deleted
export default function PresentationGrid({ presentations, onDeleted }) {
  const [toDelete, setToDelete] = useState(null);

  // Closes the pop-up and passes the deleted presentation to the page
  function handleDeleted(presentation) {
    setToDelete(null);
    onDeleted(presentation);
  }

  return (
    <>
      <div className={styles.grid}>
        {presentations.map((presentation, index) => (
          <PresentationCard
            key={presentation.id}
            presentation={presentation}
            index={index}
            onDelete={setToDelete}
          />
        ))}
      </div>
      {toDelete && (
        <DeletePresentationDialog
          presentation={toDelete}
          onDeleted={handleDeleted}
          onClose={() => setToDelete(null)}
        />
      )}
    </>
  );
}
