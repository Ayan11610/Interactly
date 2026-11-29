// File: frontend/components/layout/TopBar/TopBar.js
// Purpose: The bar above every instructor page: search box, notifications bell and the
//          user's avatar (links to the profile). Search (GEN-02) and notifications (GEN-03)
//          are not built yet, so they are shown greyed out with a "Coming soon" tooltip.
// Source: docs/design/system/components.d.ts (TopBarProps), components.css (.ix-topbar)
// Screens: GEN-01 and every instructor page

import Link from "next/link";
import Icon from "@/components/ui/Icon/Icon";
import Avatar from "@/components/ui/Avatar/Avatar";
import styles from "./TopBar.module.css";

// user = { initials, name }
export default function TopBar({ user }) {
  return (
    <header className={styles.bar}>
      <label className={styles.search} title="Coming soon">
        <span className={styles.searchIcon}>
          <Icon name="search" />
        </span>
        <span className={styles.hidden}>Search (coming soon)</span>
        <input type="search" className={styles.input} placeholder="Search presentations, sessions, people" disabled />
      </label>

      <span className={styles.fill} />

      <span className={styles.bell} title="Coming soon" role="img" aria-label="Notifications (coming soon)">
        <Icon name="bell" />
      </span>

      {user && (
        <Link href="/instructor/profile" className={styles.avatarLink} aria-label="Your profile">
          <Avatar initials={user.initials} decorative />
        </Link>
      )}
    </header>
  );
}
