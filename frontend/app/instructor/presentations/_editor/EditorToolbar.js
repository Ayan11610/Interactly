// File: frontend/app/instructor/presentations/_editor/EditorToolbar.js
// Purpose: The bar under the editor's title: save status, Edit details and Delete
//          (owner decision, step 7), and Preview / Present. Preview (IS-06) and Present
//          (starts a session, step 6) are greyed out with "Coming soon" for now.
// Source: docs/design/screens/IS-04.html (toolbar)
// Screens: IS-04 Presentation Editor, IS-05 (Edit details), IS-22 (Delete)

import Button from "@/components/ui/Button/Button";
import SaveStatus from "@/components/presentation/SaveStatus/SaveStatus";
import styles from "./Editor.module.css";

// presentationId builds the Edit details link; onDelete opens the IS-22 pop-up
export default function EditorToolbar({ presentationId, save, onDelete }) {
  return (
    <div className={styles.toolbar}>
      <SaveStatus save={save} />
      <span className={styles.spacer} />
      <Button icon="edit" href={"/instructor/presentations/" + presentationId + "/edit"}>
        Edit details
      </Button>
      <Button icon="trash" onClick={onDelete}>
        Delete
      </Button>
      <Button icon="eye" disabled title="Coming soon">
        Preview
      </Button>
      <Button icon="play" variant="primary" disabled title="Coming soon">
        Present
      </Button>
    </div>
  );
}
