// File: frontend/app/instructor/presentations/library/page.js
// Purpose: Presentation library (route "/instructor/presentations/library").
//          Suspense is needed because the view reads ?created= from the URL.
// Screens: IS-02 Presentation Library, ST-30 (Presentation created toast)

import { Suspense } from "react";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import CreateButton from "../_presentations/CreateButton";
import PresentationsSkeleton from "../_presentations/PresentationsSkeleton";
import LibraryView from "../_presentations/LibraryView";

export const metadata = {
  title: "Presentation library · Interactly",
};

// Shows the header and the library
export default function PresentationLibraryPage() {
  return (
    <>
      <PageHeader screenId="IS-02" eyebrow="Presentations" title="Presentation library" actions={<CreateButton />} />
      <Suspense fallback={<PresentationsSkeleton cards={6} />}>
        <LibraryView />
      </Suspense>
    </>
  );
}
