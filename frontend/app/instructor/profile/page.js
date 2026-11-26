// File: frontend/app/instructor/profile/page.js
// Purpose: The instructor's profile (route "/instructor/profile"): name, title, email,
//          member since and plan, with a link to Edit Profile (IAM-11).
//          The profile comes from AuthContext, which loads it after login.
// Screens: IAM-10 User Profile

"use client";

import { useAuth } from "@/hooks/useAuth";
import SettingsLayout from "../_settings/SettingsLayout";
import ProfileSummary from "../_settings/ProfileSummary";
import ProfileDetails from "../_settings/ProfileDetails";

// Shows the two profile cards
export default function ProfilePage() {
  const { profile } = useAuth();

  return (
    <SettingsLayout screenId="IAM-10" title="User Profile">
      <ProfileSummary profile={profile} />
      <ProfileDetails profile={profile} />
    </SettingsLayout>
  );
}
