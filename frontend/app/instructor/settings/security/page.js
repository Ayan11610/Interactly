// File: frontend/app/instructor/settings/security/page.js
// Purpose: Security page (route "/instructor/settings/security"): the way in to Change
//          Password. Only the Sign-in card is built; the "Where you are logged in" device
//          list from the design is left out until we keep track of devices (owner decision, step 5).
// Screens: IAM-17 Account Security Settings

"use client";

import SettingsLayout from "../../_settings/SettingsLayout";
import SignInCard from "../../_settings/SignInCard";

// Shows the Sign-in card inside the settings frame
export default function SecuritySettingsPage() {
  return (
    <SettingsLayout screenId="IAM-17" title="Account Security Settings">
      <SignInCard />
    </SettingsLayout>
  );
}
