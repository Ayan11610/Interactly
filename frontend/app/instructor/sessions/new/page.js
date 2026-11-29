// File: frontend/app/instructor/sessions/new/page.js
// Purpose: Create Session page (route "/instructor/sessions/new").
// Screens: SM-02 Create Session

import PageHeader from "@/components/ui/PageHeader/PageHeader";
import CreateSessionForm from "../_sessions/CreateSessionForm";

export const metadata = {
  title: "Create session · Interactly",
};

// Shows the header and the form
export default function CreateSessionPage() {
  return (
    <>
      <PageHeader screenId="SM-02" eyebrow="Sessions" title="Create session" />
      <CreateSessionForm />
    </>
  );
}
