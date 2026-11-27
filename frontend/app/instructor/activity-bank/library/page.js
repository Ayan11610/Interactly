// File: frontend/app/instructor/activity-bank/library/page.js
// Purpose: Activity library (route "/instructor/activity-bank/library"). The design is the
//          same as the Activity Bank (IS-10), so both pages share one view.
// Screens: IS-11 Activity Library, IS-23

import ActivityBankPage from "../_activities/ActivityBankPage";

export const metadata = {
  title: "Activity library · Interactly",
};

// Shows the shared activity bank page with the IS-11 header
export default function ActivityLibraryRoute() {
  return <ActivityBankPage screenId="IS-11" title="Activity library" />;
}
