// File: frontend/components/SideNav/SideNav.js
// Purpose: The instructor side menu: logo, main links, Help and Settings, and a card
//          with the user's initials, name and "Instructor · <plan>". The link for the
//          current page is highlighted.
// Source: docs/design/system/components.d.ts (SideNavProps), components.css (.ix-sidenav)
// Screens: GEN-01 and every instructor page

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo/Logo";
import Icon from "@/components/Icon/Icon";
import Avatar from "@/components/Avatar/Avatar";
import { mainNavItems, footerNavItems } from "./navItems";
import styles from "./SideNav.module.css";

// True when the link belongs to the page that is open. The dashboard only matches exactly,
// because every instructor URL starts with "/instructor".
function isCurrent(href, pathname) {
  if (href === "/instructor") {
    return pathname === "/instructor";
  }
  return pathname === href || pathname.startsWith(href + "/");
}

// user = { initials, name, meta } e.g. meta "Instructor · Free"
export default function SideNav({ user }) {
  const pathname = usePathname();

  // Draws one menu link
  function renderItem(item) {
    let current;
    if (isCurrent(item.href, pathname)) {
      current = "page";
    }
    return (
      <Link key={item.href} href={item.href} className={styles.item} aria-current={current}>
        <Icon name={item.icon} />
        {item.label}
      </Link>
    );
  }

  return (
    <nav aria-label="Main" className={styles.nav}>
      <Link href="/instructor" className={styles.brand} aria-label="Interactly dashboard">
        <Logo />
      </Link>
      {mainNavItems.map(renderItem)}
      <div className={styles.spacer} />
      {footerNavItems.map(renderItem)}
      {user && (
        <div className={styles.profile}>
          <Avatar initials={user.initials} size={34} decorative />
          <span className={styles.profileText}>
            <span className={styles.profileName}>{user.name}</span>
            <span className={styles.profileMeta}>{user.meta}</span>
          </span>
        </div>
      )}
    </nav>
  );
}
