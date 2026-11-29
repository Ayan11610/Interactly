// File: frontend/app/instructor/presentations/_presentations/CreatePresentationForm.js
// Purpose: The Create Presentation form. Saves a blank presentation, then (for "Upload
//          slides") sends the PDF so each page becomes a slide, then opens the library with
//          the "Presentation created" toast. If only the PDF upload fails, the presentation
//          is already saved, so trying again only sends the PDF.
// Source: docs/design/screens/IS-03.html
// Screens: IS-03 Create Presentation, ST-30 (shown on the library page), ERR-31 (create failed)

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button/Button";
import InlineError from "@/components/feedback/InlineError/InlineError";
import { useAuth } from "@/hooks/useAuth";
import { createPresentation, uploadPresentationPdf } from "@/services/presentationService";
import PresentationFields from "./PresentationFields";
import StartFromPicker from "./StartFromPicker";
import styles from "@/styles/page.module.css";

const maxPdfBytes = 50 * 1024 * 1024;

// Returns a message if the chosen file cannot be uploaded, or "" if it is fine
function checkFile(file) {
  if (!file) {
    return "Please choose a PDF file.";
  }
  const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
  if (!isPdf) {
    return "Only PDF files can be uploaded. Save your slides as PDF first.";
  }
  if (file.size > maxPdfBytes) {
    return "This file is too big. PDFs can be up to 50 MB.";
  }
  return "";
}

// Shows the two cards and the Cancel / Create presentation buttons
export default function CreatePresentationForm() {
  const router = useRouter();
  const { session } = useAuth();
  const [values, setValues] = useState({ title: "", description: "" });
  const [startFrom, setStartFrom] = useState("blank");
  const [file, setFile] = useState(null);
  const [titleError, setTitleError] = useState("");
  const [fileError, setFileError] = useState("");
  const [error, setError] = useState("");
  const [busyText, setBusyText] = useState("");
  const [createdId, setCreatedId] = useState(null);

  // Saves one field as the user types
  function handleChange(field, text) {
    setValues({ ...values, [field]: text });
    if (field === "title") {
      setTitleError("");
    }
  }

  // Keeps the chosen PDF and checks it straight away
  function handleFile(chosen) {
    setFile(chosen);
    setFileError(checkFile(chosen));
  }

  // The form's submit: stops the page reload, then saves
  function handleSubmit(event) {
    event.preventDefault();
    save();
  }

  // Checks the form, creates the presentation and uploads the PDF if one was chosen.
  // "Try again" in the error box calls it too.
  async function save() {
    setError("");
    const titleMissing = values.title.trim() === "";
    setTitleError(titleMissing ? "Please enter a title." : "");
    let fileProblem = "";
    if (startFrom === "upload") {
      fileProblem = checkFile(file);
    }
    setFileError(fileProblem);
    if (titleMissing || fileProblem) {
      return;
    }

    let presentationId = createdId;
    try {
      if (!presentationId) {
        setBusyText("Creating…");
        const created = await createPresentation(session.access_token, values);
        presentationId = created.id;
        setCreatedId(created.id);
      }
      if (startFrom === "upload") {
        setBusyText("Uploading PDF…");
        await uploadPresentationPdf(session.access_token, presentationId, file);
      }
      router.push("/instructor/presentations/library?created=" + presentationId);
    } catch (err) {
      if (presentationId) {
        setError("Your presentation was saved, nothing was lost. " + err.message);
      } else {
        setError(err.message);
      }
      setBusyText("");
    }
  }

  // The button text: what is happening now, or what pressing it will do
  let buttonText = "Create presentation";
  if (createdId) {
    buttonText = "Upload PDF again";
  }
  if (busyText) {
    buttonText = busyText;
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {error && (
        <InlineError
          title={createdId ? "Couldn't upload the PDF" : "Couldn't create the presentation"}
          text={error}
          actionLabel="Try again"
          onAction={save}
          busy={busyText !== ""}
        />
      )}
      <PresentationFields values={values} onChange={handleChange} titleError={titleError} />
      <StartFromPicker value={startFrom} onChange={setStartFrom} file={file} onFile={handleFile} fileError={fileError} />
      <div className={styles.buttons}>
        <Button href="/instructor/presentations" size="md">
          Cancel
        </Button>
        <Button type="submit" variant="primary" size="md" disabled={busyText !== ""}>
          {buttonText}
        </Button>
      </div>
    </form>
  );
}
