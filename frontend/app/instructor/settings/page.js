// File: frontend/app/instructor/settings/page.js
// Purpose: Account Settings page (route "/instructor/settings"): change email, language and
//          time zone (coming soon), email preferences (coming soon), log out and delete account.
// Screens: IAM-12 Account Settings, POP-01 (Log out), POP-02 (Delete account), ST-29 style toast

"use client";

import { useState } from "react";
import Toast from "@/components/ui/Toast/Toast";
import SettingsLayout from "../_settings/SettingsLayout";
import AccountCard from "../_settings/AccountCard";
import EmailPrefsCard from "../_settings/EmailPrefsCard";
import DangerZoneCard from "../_settings/DangerZoneCard";

// Shows the three cards and a toast after the email changes
export default function AccountSettingsPage() {
  const [changedEmail, setChangedEmail] = useState("");

  return (
    <SettingsLayout screenId="IAM-12" title="Account Settings">
      <AccountCard onEmailChanged={setChangedEmail} />
      <EmailPrefsCard />
      <DangerZoneCard />
      {changedEmail && (
        <Toast title="Email changed" text={"You now log in with " + changedEmail} onClose={() => setChangedEmail("")} />
      )}
    </SettingsLayout>
  );
}
