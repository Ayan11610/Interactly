// File: frontend/components/ui/BackLink/BackLink.js
// Purpose: The small "← Sessions" / "← Lecture 7" link under the page header.
// Source: docs/design/screens/SM-08.html, SM-09.html, SM-10.html
// Screens: SM-04, SM-08, SM-09, SM-10

import Link from "next/link";
import Icon from "@/components/ui/Icon/Icon";
import styles from "./BackLink.module.css";

// href is where it goes; children is the text
export default function BackLink({ href, children }) {
  return (
    <Link href={href} className={styles.back}>
      <Icon name="arrow-left" size={18} />
      {children}
    </Link>
  );
}
