// File: frontend/app/(public)/terms/page.js
// Purpose: Terms and conditions page (route "/terms"). Public: anyone can open it. Logged-in instructors
//          see it inside the app shell; everyone else sees the public header and footer.
// Screens: GEN-09 (Terms & Conditions)

import LegalFrame from "@/components/layout/LegalFrame/LegalFrame";
import LegalPage from "@/components/layout/LegalPage/LegalPage";
import { termsContent } from "../_legal/termsContent";

export const metadata = {
  title: "Terms and conditions · Interactly",
};

// Shows the terms text in the right frame
export default function TermsPage() {
  return (
    <LegalFrame screenCode="GEN-09">
      <LegalPage content={termsContent} />
    </LegalFrame>
  );
}
