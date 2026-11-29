// File: frontend/app/instructor/activity-bank/new/page.js
// Purpose: Create Activity page (route "/instructor/activity-bank/new").
// Screens: IS-12 Create Activity

import PageHeader from "@/components/ui/PageHeader/PageHeader";
import CreateActivityForm from "../_activities/CreateActivityForm";

export const metadata = {
  title: "Create activity · Interactly",
};

// Shows the header and the form
export default function CreateActivityPage() {
  return (
    <>
      <PageHeader screenId="IS-12" eyebrow="Activity bank" title="Create activity" />
      <CreateActivityForm />
    </>
  );
}
