// File: frontend/app/instructor/help/page.js
// Purpose: Help & Support page (route "/instructor/help"), opened from Help in the side menu.
// Screens: GEN-05 Help & Support (no design file; built by the team with the design system,
//          owner decision 2026-11-29)

import HelpView from "@/components/help/HelpView";
import { instructorHelpLinks } from "@/components/help/helpTopics";

export const metadata = {
  title: "Help · Interactly",
};

// Shows the help page inside the app shell (the instructor layout adds it)
export default function HelpPage() {
  return <HelpView links={instructorHelpLinks} />;
}
