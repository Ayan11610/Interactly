// File: frontend/app/instructor/[section]/page.js
// Purpose: One shared page for every instructor menu link that is not built yet
//          (e.g. "/instructor/reports"). It shows the shared empty state with
//          "Coming in a later phase". A real page folder (e.g. app/instructor/sessions/)
//          always wins over this one, so built pages replace it automatically.
//          Unknown URLs show the 404 page.
// Screens: SideNav links from GEN-01 (uses the ST-11 empty-state design)

import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader/PageHeader";
import EmptyState from "@/components/EmptyState/EmptyState";
import { comingSoonSections } from "./comingSoonSections";
import TemporaryLogOut from "./TemporaryLogOut";

// Shows the page name and the "coming later" message for the section in the URL
export default async function ComingSoonPage({ params }) {
  const { section } = await params;
  const label = comingSoonSections[section];
  if (!label) {
    notFound();
  }

  return (
    <>
      <PageHeader title={label} />
      <EmptyState
        title="Coming in a later phase"
        text={label + " isn't built yet. It will appear here when that part of Interactly is ready."}
        actionLabel="Go to dashboard"
        actionHref="/instructor"
      >
        {section === "settings" && <TemporaryLogOut />}
      </EmptyState>
    </>
  );
}
