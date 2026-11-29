// File: frontend/app/instructor/_settings/EmailPrefsCard.js
// Purpose: The "Email me about" card of Account Settings. Nothing sends these emails yet,
//          so the switches are shown off and greyed out with a "Coming soon" tooltip
//          (owner decision, step 5). Nothing is saved.
// Source: docs/design/screens/IAM-12.html (second card)
// Screens: IAM-12 Account Settings

import Card from "@/components/ui/Card/Card";
import Toggle from "@/components/ui/Toggle/Toggle";
import styles from "./Settings.module.css";

// Shows the three switches from the design
export default function EmailPrefsCard() {
  return (
    <Card>
      <h3 className={styles.cardTitle}>Email me about</h3>
      <Toggle label="New questions during sessions" disabled title="Coming soon" />
      <Toggle label="Reports ready" disabled title="Coming soon" />
      <Toggle label="AI insights" description="When a misconception is found" disabled title="Coming soon" />
    </Card>
  );
}
