// File: frontend/app/instructor/activity-bank/_activities/ActivityBankPage.js
// Purpose: The page frame shared by the Activity Bank and the Activity Library: the header
//          with "Create activity" and the table view. Suspense is needed because the view
//          reads ?created= from the URL.
// Source: docs/design/screens/IS-10.html, IS-11.html
// Screens: IS-10 Activity Bank, IS-11 Activity Library

import { Suspense } from "react";
import PageHeader from "@/components/ui/PageHeader/PageHeader";
import Button from "@/components/ui/Button/Button";
import Skeleton from "@/components/ui/Skeleton/Skeleton";
import ActivityBankView from "./ActivityBankView";

// screenId and title are the only differences between the two pages
export default function ActivityBankPage({ screenId, title }) {
  const createButton = (
    <Button href="/instructor/activity-bank/new" variant="primary" size="md" icon="plus">
      Create activity
    </Button>
  );

  return (
    <>
      <PageHeader screenId={screenId} eyebrow="Reusable activities" title={title} actions={createButton} />
      <Suspense fallback={<Skeleton height={320} />}>
        <ActivityBankView />
      </Suspense>
    </>
  );
}
