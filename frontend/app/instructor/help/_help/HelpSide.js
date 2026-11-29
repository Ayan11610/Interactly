// File: frontend/app/instructor/help/_help/HelpSide.js
// Purpose: The side column of the Help page: keyboard shortcuts for live control and the
//          projector, and links to the pages people look for most.
// Screens: GEN-05 Help & Support

import Link from "next/link";
import Card from "@/components/ui/Card/Card";
import { shortcuts } from "./helpTopics";
import styles from "./Help.module.css";

const usefulLinks = [
  { label: "Live control", href: "/instructor/live-control" },
  { label: "Account security", href: "/instructor/settings/security" },
  { label: "Terms and conditions", href: "/terms" },
  { label: "Privacy policy", href: "/privacy" },
  { label: "About Interactly", href: "/about" },
];

// Shows the shortcuts and links cards
export default function HelpSide() {
  return (
    <div className={styles.side}>
      <Card>
        <h3 className={styles.topicTitle}>Keyboard shortcuts</h3>
        <dl className={styles.shortcuts}>
          {shortcuts.map((item) => (
            <div key={item.action} className={styles.shortcut}>
              <dt className={styles.keys}>{item.keys}</dt>
              <dd className={styles.keyAction}>{item.action}</dd>
            </div>
          ))}
        </dl>
      </Card>
      <Card>
        <h3 className={styles.topicTitle}>Useful pages</h3>
        <ul className={styles.links}>
          {usefulLinks.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className={styles.link}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
