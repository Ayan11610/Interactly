// File: frontend/app/instructor/_dashboard/DashboardHeader.js
// Purpose: Top of the dashboard: screen code, today's date, "Good morning, <first name>"
//          and the two quick actions.
// Screens: GEN-01, ST-02 (same header without the buttons)

import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Button from "@/components/ui/Button/Button";
import { getFirstName } from "@/utils/userDisplay";
import { getGreeting, getShortDate } from "./greeting";

// name is the profile name. showActions adds New presentation and Start a session
// (left out while loading, as in ST-02).
export default function DashboardHeader({ name, showActions = false }) {
  const now = new Date();
  const firstName = getFirstName(name);

  let title = getGreeting(now);
  if (firstName) {
    title = title + ", " + firstName;
  }

  let actions = null;
  if (showActions) {
    actions = (
      <>
        <Button href="/instructor/presentations" size="md" icon="plus">
          New presentation
        </Button>
        <Button href="/instructor/sessions" variant="primary" size="md" icon="play">
          Start a session
        </Button>
      </>
    );
  }

  return <PageHeader screenId="GEN-01" eyebrow={getShortDate(now)} title={title} actions={actions} />;
}
