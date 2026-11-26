// File: frontend/app/instructor/_settings/settingsLinks.js
// Purpose: The links in the Settings side menu, in the design order. Links without href are
//          not built yet and are shown greyed out with a "Coming soon" tooltip.
//          Security opens Change Password (IAM-13) until the Security page (IAM-17) is built.
// Source: docs/design/screens/IAM-10.html (Settings menu)
// Screens: IAM-10, IAM-11, IAM-12

export const settingsLinks = [
  { label: "Profile", href: "/instructor/profile" }, // IAM-10, IAM-11
  { label: "Account", href: "/instructor/settings" }, // IAM-12
  { label: "Security", href: "/change-password" }, // IAM-13 for now; IAM-17 later
  { label: "Session access" }, // IAM-14, later
  { label: "Joining screen" }, // IAM-15, later
  { label: "Access rules" }, // IAM-16, later
  { label: "Preferences" }, // GEN-07, later
  { label: "Privacy" }, // GEN-08, later
];
