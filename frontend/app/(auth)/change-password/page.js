// File: frontend/app/(auth)/change-password/page.js
// Purpose: Change Password page (route "/change-password") for logged-in instructors.
//          Opened from Settings -> Security until the Security page (IAM-17) is built.
//          Logged-out visitors go to the login page; other roles see Access Denied (IAM-18).
// Screens: IAM-13 Change Password

import RoleGate from "@/components/RoleGate/RoleGate";
import AuthSplitLayout from "../_auth/AuthSplitLayout";
import ChangePasswordForm from "../_auth/ChangePasswordForm";

export const metadata = {
  title: "Change password · Interactly",
};

// Shows the IAM-13 card
export default function ChangePasswordPage() {
  return (
    <RoleGate allowedRoles={["instructor"]} loginPath="/login">
      <AuthSplitLayout screenCode="IAM-13">
        <ChangePasswordForm />
      </AuthSplitLayout>
    </RoleGate>
  );
}
