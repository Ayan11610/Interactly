// File: frontend/app/instructor/[section]/comingSoonSections.js
// Purpose: The instructor pages that are not built yet, by URL part, with the name shown on
//          the "Coming in a later phase" page. When a page is built (e.g. activity-bank in
//          step 7), its own folder takes over the URL; remove its line here at the same time.
// Screens: SideNav links (GEN-01); IAM-10 and IAM-12 come in step 5

export const comingSoonSections = {
  presentations: "Presentations", // IS-01, step 7
  "activity-bank": "Activity bank", // IS-10, step 7
  sessions: "Sessions", // SM-01, step 6
  participants: "Participants", // PM-01, later phase
  "live-control": "Live control", // LC-01, later phase
  reports: "Reports", // REP-01, later phase
  "ai-insights": "AI insights", // AI-01, later phase
  subscription: "Subscription", // SUB-01, later phase
  help: "Help", // GEN-05, later phase
  settings: "Settings", // IAM-12, step 5
  profile: "Profile", // IAM-10, step 5
};
