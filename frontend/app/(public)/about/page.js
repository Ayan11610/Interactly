// File: frontend/app/(public)/about/page.js
// Purpose: About Interactly page (route "/about"). Public: anyone can open it. Logged-in instructors
//          see it inside the app shell; everyone else sees the public header and footer.
// Screens: GEN-11 (About Interactly)

import LegalFrame from "@/components/layout/LegalFrame/LegalFrame";
import LegalPage from "@/components/layout/LegalPage/LegalPage";
import { aboutContent } from "../_legal/aboutContent";

export const metadata = {
  title: "About · Interactly",
};

// Shows the about text in the right frame
export default function AboutPage() {
  return (
    <LegalFrame screenCode="GEN-11">
      <LegalPage content={aboutContent} />
    </LegalFrame>
  );
}
