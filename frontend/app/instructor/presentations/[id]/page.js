// File: frontend/app/instructor/presentations/[id]/page.js
// Purpose: Presentation Editor page (route "/instructor/presentations/<id>"): loads the
//          presentation and its slides, then shows the editor.
// Screens: IS-04 Presentation Editor, ERR-33 (failed to load), ERR-09 / ERR-10 (missing / not yours)

"use client";

import { useParams } from "next/navigation";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import ErrorState from "@/components/feedback/ErrorState/ErrorState";
import { useApiData } from "@/hooks/useApiData";
import { fetchPresentation } from "@/services/presentationService";
import PresentationEditor from "../_editor/PresentationEditor";

// Reads the id from the URL, loads the presentation and shows the editor
export default function PresentationEditorPage() {
  const params = useParams();
  const loader = (token) => fetchPresentation(token, params.id);
  const { data, error, errorStatus, retry } = useApiData(loader, params.id);

  if (error) {
    return <ErrorState title="Couldn't load this presentation" text={error} onRetry={retry} status={errorStatus} />;
  }
  if (!data) {
    return (
      <>
        <PageHeader screenId="IS-04" eyebrow="Presentation Editor" title="Loading…" />
        <Skeleton height={480} />
      </>
    );
  }

  return (
    <>
      <PageHeader screenId="IS-04" eyebrow="Presentation Editor" title={data.presentation.title} />
      <PresentationEditor presentation={data.presentation} initialSlides={data.slides} />
    </>
  );
}
