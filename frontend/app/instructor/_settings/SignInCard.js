// File: frontend/app/instructor/_settings/SignInCard.js
// Purpose: The "Sign-in" card of the Security page: the Password row with a Change button
//          (opens Change Password, IAM-13) and Two-step verification, which is not built yet,
//          so its switch is greyed out with a "Coming soon" tooltip.
//          "Changed 3 months ago" from the design is left out: Supabase does not tell us
//          when the password was last changed.
// Source: docs/design/screens/IAM-17.dc.html (first card)
// Screens: IAM-17 Account Security Settings

import Card from "@/components/ui/Card/Card";
import Button from "@/components/ui/Button/Button";
import Toggle from "@/components/ui/Toggle/Toggle";
import styles from "./Settings.module.css";

// Shows the two sign-in rows
export default function SignInCard() {
  return (
    <Card>
      <h3 className={styles.cardTitle}>Sign-in</h3>
      <div className={styles.row}>
        <strong>Password</strong>
        <Button href="/change-password">Change</Button>
      </div>
      <Toggle
        label="Two-step verification"
        description="Code from an authenticator app"
        disabled
        title="Coming soon"
      />
    </Card>
  );
}
