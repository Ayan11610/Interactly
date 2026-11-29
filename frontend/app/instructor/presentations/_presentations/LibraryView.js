// File: frontend/app/instructor/presentations/_presentations/LibraryView.js
// Purpose: The presentation library: every presentation as a card, with search and sort.
//          After IS-03 creates a presentation it opens this page with ?created=<id>, and the
//          "Presentation created" toast (ST-30) is shown with a View button to the editor.
// Source: docs/design/screens/IS-02.html, ST-11.html, ST-30.html
// Screens: IS-02, ST-11, ST-30, IS-22, ERR-08

"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import EmptyState from "@/components/feedback/EmptyState/EmptyState";
import ErrorState from "@/components/feedback/ErrorState/ErrorState";
import Toast from "@/components/ui/Toast/Toast";
import Button from "@/components/ui/Button/Button";
import { useApiData } from "@/hooks/useApiData";
import { fetchPresentations } from "@/services/presentationService";
import LibraryToolbar from "@/components/ui/LibraryToolbar/LibraryToolbar";
import PresentationGrid from "@/components/presentation/PresentationGrid/PresentationGrid";
import PresentationsSkeleton from "./PresentationsSkeleton";
import styles from "@/styles/page.module.css";

// Returns the presentations whose title contains the search text, in the chosen order
function filterAndSort(presentations, search, sort) {
  const words = search.trim().toLowerCase();
  const shown = [];
  for (const presentation of presentations) {
    if (presentation.title.toLowerCase().includes(words)) {
      shown.push(presentation);
    }
  }
  if (sort === "title") {
    shown.sort((a, b) => a.title.localeCompare(b.title));
  }
  return shown;
}

// Shows the toolbar and the cards (or the loading, error and empty states)
export default function LibraryView() {
  const params = useSearchParams();
  const { data, error, errorStatus, retry, setData } = useApiData(fetchPresentations, "library");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("recent");
  const [createdId, setCreatedId] = useState(Number(params.get("created")));

  if (error) {
    return <ErrorState text={error} onRetry={retry} status={errorStatus} />;
  }
  if (!data) {
    return <PresentationsSkeleton cards={6} />;
  }
  if (data.length === 0) {
    return (
      <EmptyState
        title="No presentations yet"
        text="Start with a blank deck or upload your slides."
        actionLabel="Create presentation"
        actionHref="/instructor/presentations/new"
      />
    );
  }

  const shown = filterAndSort(data, search, sort);
  const created = data.find((item) => item.id === createdId);

  return (
    <>
      <LibraryToolbar search={search} onSearch={setSearch} sort={sort} onSort={setSort} />
      {shown.length === 0 && <p className={styles.noMatch}>No presentations match “{search.trim()}”.</p>}
      <PresentationGrid
        presentations={shown}
        onDeleted={(deleted) => setData(data.filter((item) => item.id !== deleted.id))}
      />
      {created && (
        <Toast
          title="Presentation created"
          text={"“" + created.title + "”"}
          onClose={() => setCreatedId(0)}
          action={
            <Button href={"/instructor/presentations/" + created.id} size="md">
              View
            </Button>
          }
        />
      )}
    </>
  );
}
