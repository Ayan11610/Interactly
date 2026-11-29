// File: frontend/app/(public)/privacy/page.js
// Purpose: Privacy policy page (route "/privacy"). Public: anyone can open it. Logged-in instructors
//          see it inside the app shell; everyone else sees the public header and footer.
// Screens: GEN-10 (Privacy Policy)

import LegalFrame from "@/components/layout/LegalFrame/LegalFrame";
import LegalPage from "@/components/layout/LegalPage/LegalPage";
import { privacyContent } from "../_legal/privacyContent";

export const metadata = {
  title: "Privacy policy · Interactly",
};

// Shows the privacy text in the right frame
export default function PrivacyPage() {
  return (
    <LegalFrame screenCode="GEN-10">
      <LegalPage content={privacyContent} />
    </LegalFrame>
  );
}
