// File: frontend/components/layout/SideNav/navItems.js
// Purpose: The links in the instructor side menu, in the design order, with the screen
//          each one opens. Pages that are not built yet show "Coming in a later phase"
//          (app/instructor/[section]/page.js) until their own page is added.
// Source: docs/design/screens/GEN-01.html (SideNav)
// Screens: GEN-01 and every instructor page

// Main links (top of the menu)
export const mainNavItems = [
  { label: "Dashboard", icon: "home", href: "/instructor" }, // GEN-01
  { label: "Presentations", icon: "presentation", href: "/instructor/presentations" }, // IS-01, step 7
  { label: "Activity bank", icon: "activity-bank", href: "/instructor/activity-bank" }, // IS-10, step 7
  { label: "Sessions", icon: "play", href: "/instructor/sessions" }, // SM-01, step 6
  { label: "Participants", icon: "participants", href: "/instructor/participants" }, // PM-01, later phase
  { label: "Live control", icon: "live", href: "/instructor/live-control" }, // LC-01, built early for the demo
  { label: "Reports", icon: "reports", href: "/instructor/reports" }, // REP-01, later phase
  { label: "AI insights", icon: "ai-insights", href: "/instructor/ai-insights" }, // AI-01, later phase
  { label: "Subscription", icon: "subscription", href: "/instructor/subscription" }, // SUB-01, later phase
];

// Links at the bottom of the menu, above the user card.
// alsoCurrentFor lists other pages that highlight the same link (the design highlights
// Settings on the profile pages IAM-10 and IAM-11 too).
export const footerNavItems = [
  { label: "Help", icon: "help", href: "/instructor/help" }, // GEN-05 (team design)
  { label: "Settings", icon: "settings", href: "/instructor/settings", alsoCurrentFor: ["/instructor/profile"] }, // IAM-12
];
