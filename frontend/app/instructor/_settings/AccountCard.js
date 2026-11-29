// File: frontend/app/instructor/_settings/AccountCard.js
// Purpose: The "Account" card of Account Settings: email (can be changed with a code),
//          language and time zone. Language and time zone are not built yet, so they are
//          shown greyed out with a "Coming soon" tooltip (owner decision, step 5).
// Source: docs/design/screens/IAM-12.html (first card)
// Screens: IAM-12 Account Settings

"use client";

import Card from "@/components/ui/Card/Card";
import Select from "@/components/ui/Select/Select";
import EmailChangeField from "./EmailChangeField";
import styles from "./Settings.module.css";

// onEmailChanged(newEmail) is passed on to the email field
export default function AccountCard({ onEmailChanged }) {
  return (
    <Card>
      <h3 className={styles.cardTitle}>Account</h3>
      <div className={styles.fields}>
        <EmailChangeField onChanged={onEmailChanged} />
        <div title="Coming soon">
          <Select label="Language" options={["English"]} disabled />
        </div>
        <div title="Coming soon">
          <Select label="Time zone" options={["Asia/Karachi (UTC+05:00)"]} disabled />
        </div>
      </div>
    </Card>
  );
}
