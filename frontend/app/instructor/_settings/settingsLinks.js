// File: frontend/app/instructor/_settings/settingsLinks.js
// Purpose: The links in the Settings side menu, in the design order. Links without href are
//          not built yet and are shown greyed out with a "Coming soon" tooltip.
//          exact means only that exact URL highlights the link (Account's URL is the start
//          of Security's URL, so Account must not light up on the Security page).
// Source: docs/design/screens/IAM-10.html (Settings menu)
// Screens: IAM-10, IAM-11, IAM-12, IAM-17

export const settingsLinks = [
  { label: "Profile", href: "/instructor/profile" }, // IAM-10, IAM-11
  { label: "Account", href: "/instructor/settings", exact: true }, // IAM-12
  { label: "Security", href: "/instructor/settings/security" }, // IAM-17 (Change opens IAM-13)
  { label: "Session access" }, // IAM-14, later
  { label: "Joining screen" }, // IAM-15, later
  { label: "Access rules" }, // IAM-16, later
  { label: "Preferences" }, // GEN-07, later
  { label: "Privacy" }, // GEN-08, later
];
