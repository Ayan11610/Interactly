// File: frontend/app/instructor/activity-bank/page.js
// Purpose: Activity bank (route "/instructor/activity-bank"): every reusable activity.
// Screens: IS-10 Activity Bank, ST-15, ST-32, IS-23

import ActivityBankPage from "./_activities/ActivityBankPage";

export const metadata = {
  title: "Activity bank · Interactly",
};

// Shows the shared activity bank page with the IS-10 header
export default function ActivityBankRoute() {
  return <ActivityBankPage screenId="IS-10" title="Activity bank" />;
}
