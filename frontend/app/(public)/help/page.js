// File: frontend/app/(public)/help/page.js
// Purpose: Public Help & Support page (route "/help"), linked from the public footer. Anyone can
//          open it. Logged-in instructors see it inside the app shell; everyone else sees the
//          public header and footer (same frame as Terms, Privacy and About).
// Screens: GEN-05 Help & Support (no design file; built by the team with the design system)

import LegalFrame from "@/components/layout/LegalFrame/LegalFrame";
import HelpView from "@/components/help/HelpView";
import { publicHelpLinks } from "@/components/help/helpTopics";

export const metadata = {
  title: "Help · Interactly",
};

// Shows the help page with links for visitors
export default function PublicHelpPage() {
  return (
    <LegalFrame>
      <HelpView links={publicHelpLinks} />
    </LegalFrame>
  );
}
