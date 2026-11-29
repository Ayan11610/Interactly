// File: frontend/app/instructor/presentations/_presentations/StartFromPicker.js
// Purpose: The "Start from" card: Blank, Upload slides (PDF only, owner decision, step 7)
//          and Template (greyed out, "Coming soon"). Picking Upload slides shows a
//          "Choose PDF" button and the chosen file's name and size.
// Source: docs/design/screens/IS-03.html
// Screens: IS-03 Create Presentation

"use client";

import { useRef } from "react";
import Card from "@/components/ui/Card/Card";
import Button from "@/components/ui/Button/Button";
import styles from "@/styles/choice.module.css";
import shared from "@/styles/page.module.css";

const options = [
  { value: "blank", title: "Blank", text: "Empty deck, add slides as you go" },
  { value: "upload", title: "Upload slides", text: "PDF, up to 50 MB. Each page becomes a slide" },
  { value: "template", title: "Template", text: "Coming soon", disabled: true },
];

// Returns the file size as "2.4 MB", or "320 KB" for files under 1 MB
function formatSize(bytes) {
  const megabyte = 1024 * 1024;
  if (bytes < megabyte) {
    return Math.max(1, Math.round(bytes / 1024)) + " KB";
  }
  return (bytes / megabyte).toFixed(1) + " MB";
}

// value is "blank" or "upload"; file is the chosen PDF (or null); fileError is shown under it
export default function StartFromPicker({ value, onChange, file, onFile, fileError }) {
  const fileInput = useRef(null);

  return (
    <Card>
      <h3 className={shared.panelTitle}>Start from</h3>
      <div className={styles.options}>
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className={styles.option}
            aria-pressed={value === option.value}
            disabled={option.disabled}
            onClick={() => onChange(option.value)}
          >
            <span className={styles.optionTitle}>{option.title}</span>
            <span className={styles.optionText}>{option.text}</span>
          </button>
        ))}
      </div>
      {value === "upload" && (
        <div className={styles.upload}>
          <input
            ref={fileInput}
            type="file"
            accept="application/pdf,.pdf"
            className={styles.hiddenInput}
            onChange={(e) => onFile(e.target.files[0] || null)}
          />
          <Button onClick={() => fileInput.current.click()}>
            Choose PDF
          </Button>
          {file && (
            <span className={styles.fileName}>
              {file.name} · {formatSize(file.size)}
            </span>
          )}
          {!file && !fileError && <span className={styles.fileHint}>No file chosen</span>}
          {fileError && (
            <span className={styles.fileError} role="alert">
              {fileError}
            </span>
          )}
        </div>
      )}
    </Card>
  );
}
