// File: frontend/app/instructor/presentations/_editor/SlideSettings.js
// Purpose: The "Settings" panel on the right of the editor for the open slide: its type,
//          a name field for PDF pages, and Delete slide. The activity settings from the design
//          (timer, points, leaderboard, golden question) come with the activity editors in step 8.
// Source: docs/design/screens/IS-04.html (aside "Settings")
// Screens: IS-04 Presentation Editor

"use client";

import { useState } from "react";
import Card from "@/components/ui/Card/Card";
import Button from "@/components/ui/Button/Button";
import TextField from "@/components/ui/TextField/TextField";
import { getActivityTypeLabel } from "@/utils/activityTypes";
import styles from "./Editor.module.css";

const typeNames = { content: "Text slide", activity: "Activity", pdf_page: "PDF page" };

// The "Slide name" field for PDF pages, saved when it loses focus
function PdfNameField({ slide, onSave }) {
  const [title, setTitle] = useState(slide.title || "");

  // Saves the name if it changed
  function saveName() {
    if (title.trim() !== (slide.title || "")) {
      onSave({ title: title });
    }
  }

  return (
    <TextField
      label="Slide name"
      maxLength={120}
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      onBlur={saveName}
    />
  );
}

// slide is the open slide (or null); onSave(fields) renames it; onDelete opens the delete pop-up
export default function SlideSettings({ slide, onSave, onDelete }) {
  return (
    <aside aria-label="Settings" className={styles.settingsColumn}>
      <Card className={styles.settingsCard}>
        <h4 className={styles.settingsTitle}>Settings</h4>
        {!slide && <p className={styles.settingsNote}>Add a slide to see its settings.</p>}
        {slide && (
          <>
            <dl className={styles.settingsList}>
              <dt>Slide type</dt>
              <dd>{typeNames[slide.slideType]}</dd>
              {slide.activity && (
                <>
                  <dt>Activity type</dt>
                  <dd>{getActivityTypeLabel(slide.activity.activityType)}</dd>
                </>
              )}
            </dl>
            {slide.slideType === "pdf_page" && <PdfNameField key={slide.id} slide={slide} onSave={onSave} />}
            <Button icon="trash" block onClick={onDelete}>
              Delete slide
            </Button>
          </>
        )}
      </Card>
    </aside>
  );
}
