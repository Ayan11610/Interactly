// File: frontend/app/instructor/_settings/SettingsNav.js
// Purpose: The Settings side menu (Profile, Account, Security, ...). The open page is
//          highlighted; pages that are not built yet are greyed out.
// Source: docs/design/screens/IAM-10.html (nav aria-label="Settings")
// Screens: IAM-10, IAM-11, IAM-12, IAM-17

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { settingsLinks } from "./settingsLinks";
import styles from "./Settings.module.css";

// Shows every settings link
export default function SettingsNav() {
  const pathname = usePathname();

  // Draws one link, or a greyed-out label when the page is not built yet
  function renderLink(link) {
    if (!link.href) {
      return (
        <span key={link.label} className={styles.navItem + " " + styles.navSoon} title="Coming soon" aria-disabled="true">
          {link.label}
        </span>
      );
    }

    let isOpen = pathname === link.href;
    if (!link.exact && pathname.startsWith(link.href + "/")) {
      isOpen = true;
    }
    let current;
    if (isOpen) {
      current = "page";
    }
    return (
      <Link key={link.label} href={link.href} className={styles.navItem} aria-current={current}>
        {link.label}
      </Link>
    );
  }

  return (
    <nav aria-label="Settings" className={styles.nav}>
      {settingsLinks.map(renderLink)}
    </nav>
  );
}
