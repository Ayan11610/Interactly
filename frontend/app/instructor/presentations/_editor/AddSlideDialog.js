// File: frontend/app/instructor/presentations/_editor/AddSlideDialog.js
// Purpose: The "Add a slide" pop-up: a text slide, or an activity picked from the
//          instructor's activity bank. (The design's "Add slide" opens IS-19, which is not
//          in phase 1, so this small pop-up is used instead.)
// Screens: IS-04 Presentation Editor ("Add slide")

"use client";

import { useState } from "react";
import Link from "next/link";
import Dialog from "@/components/Dialog/Dialog";
import Button from "@/components/Button/Button";
import Select from "@/components/Select/Select";
import { useApiData } from "@/hooks/useApiData";
import { fetchActivities } from "@/services/activityService";
import { getActivityTypeLabel } from "@/services/activityTypes";
import choice from "../_presentations/StartFrom.module.css";
import styles from "./Editor.module.css";

// onAdd(fields) adds the slide; onClose hides the pop-up
export default function AddSlideDialog({ onAdd, onClose }) {
  const { data: activities } = useApiData(fetchActivities, "add-slide");
  const [slideType, setSlideType] = useState("content");
  const [activityId, setActivityId] = useState("");

  // Builds the drop-down options from the activity bank
  const options = [{ value: "", label: "Choose an activity" }];
  if (activities) {
    for (const activity of activities) {
      options.push({ value: String(activity.id), label: activity.title + " (" + getActivityTypeLabel(activity.activityType) + ")" });
    }
  }

  // Sends the chosen slide to the editor
  function handleAdd() {
    if (slideType === "content") {
      onAdd({ slideType: "content" });
    } else {
      onAdd({ slideType: "activity", activityId: Number(activityId) });
    }
  }

  const canAdd = slideType === "content" || activityId !== "";

  return (
    <Dialog
      title="Add a slide"
      icon="plus"
      onClose={onClose}
      actions={
        <>
          <Button size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" size="md" onClick={handleAdd} disabled={!canAdd}>
            Add slide
          </Button>
        </>
      }
    >
      <div className={styles.addChoices}>
        <button type="button" className={choice.option} aria-pressed={slideType === "content"} onClick={() => setSlideType("content")}>
          <span className={choice.optionTitle}>Text slide</span>
          <span className={choice.optionText}>A title and some text</span>
        </button>
        <button type="button" className={choice.option} aria-pressed={slideType === "activity"} onClick={() => setSlideType("activity")}>
          <span className={choice.optionTitle}>Activity</span>
          <span className={choice.optionText}>A poll, true / false or quiz from your bank</span>
        </button>
      </div>
      {slideType === "activity" && activities && activities.length > 0 && (
        <Select label="Activity" options={options} value={activityId} onChange={(e) => setActivityId(e.target.value)} />
      )}
      {slideType === "activity" && activities && activities.length === 0 && (
        <p className={styles.settingsNote}>
          Your activity bank is empty. <Link href="/instructor/activity-bank">Go to the activity bank</Link>
        </p>
      )}
    </Dialog>
  );
}
