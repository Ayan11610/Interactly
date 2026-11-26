// File: frontend/app/instructor/profile/edit/page.js
// Purpose: Edit Profile page (route "/instructor/profile/edit"): change the display name
//          and title. Cancel goes back to the profile (IAM-10).
// Screens: IAM-11 Edit Profile, ST-29 (Profile saved toast)

"use client";

import SettingsLayout from "../../_settings/SettingsLayout";
import EditProfileForm from "../../_settings/EditProfileForm";

// Shows the edit form inside the settings frame
export default function EditProfilePage() {
  return (
    <SettingsLayout screenId="IAM-11" title="Edit Profile">
      <EditProfileForm />
    </SettingsLayout>
  );
}
