// File: frontend/app/instructor/_settings/SettingsLayout.js
// Purpose: The frame shared by the settings pages: page header ("Settings" eyebrow),
//          the Settings menu on the left and the page's cards on the right.
// Source: docs/design/screens/IAM-10.html, IAM-11.html, IAM-12.html
// Screens: IAM-10, IAM-11, IAM-12, IAM-17

import PageHeader from "@/components/ui/PageHeader/PageHeader";
import SettingsNav from "./SettingsNav";
import styles from "./Settings.module.css";

// screenId e.g. "IAM-10"; title e.g. "User Profile"; children are the cards
export default function SettingsLayout({ screenId, title, children }) {
  return (
    <>
      <PageHeader screenId={screenId} eyebrow="Settings" title={title} />
      <div className={styles.columns}>
        <div className={styles.menu}>
          <SettingsNav />
        </div>
        <div className={styles.content}>{children}</div>
      </div>
    </>
  );
}
