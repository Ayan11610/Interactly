// File: frontend/app/instructor/presentations/new/page.js
// Purpose: Create Presentation page (route "/instructor/presentations/new").
// Screens: IS-03 Create Presentation

import PageHeader from "@/components/ui/PageHeader/PageHeader";
import CreatePresentationForm from "../_presentations/CreatePresentationForm";

export const metadata = {
  title: "Create presentation · Interactly",
};

// Shows the header and the form
export default function CreatePresentationPage() {
  return (
    <>
      <PageHeader screenId="IS-03" eyebrow="Presentations" title="Create Presentation" />
      <CreatePresentationForm />
    </>
  );
}
