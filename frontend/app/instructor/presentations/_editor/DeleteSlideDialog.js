// File: frontend/app/instructor/presentations/_editor/DeleteSlideDialog.js
// Purpose: The "Delete this slide?" pop-up. An activity slide only leaves this presentation;
//          the activity stays in the activity bank.
// Screens: IS-04 Presentation Editor
// Diagram: class diagram (Slide.deleteSlide())

import Dialog from "@/components/ui/Dialog/Dialog";
import Button from "@/components/ui/Button/Button";
import { slideLabel } from "@/utils/slideLabel";

// slide is the slide to delete; onConfirm deletes it; onClose hides the pop-up
export default function DeleteSlideDialog({ slide, onConfirm, onClose }) {
  let text = "This slide will be removed from the presentation.";
  if (slide.slideType === "activity") {
    text = "This slide will be removed from the presentation. The activity stays in your activity bank.";
  }

  return (
    <Dialog
      title={"Delete “" + slideLabel(slide) + "”?"}
      text={text}
      icon="trash"
      onClose={onClose}
      actions={
        <>
          <Button size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="danger" size="md" onClick={onConfirm}>
            Delete slide
          </Button>
        </>
      }
    />
  );
}
