// File: frontend/components/ui/Skeleton/Skeleton.js
// Purpose: The design-system loading placeholder: an outlined box with a moving shimmer.
//          This is the one shared loading state for parts of a page.
// Source: docs/design/system/components.d.ts (Skeleton), components.css (.ix-skel)
// Screens: ST-02 (Dashboard Loading) and later loading states

import styles from "./Skeleton.module.css";

// width and height are any CSS size (numbers are pixels)
export default function Skeleton({ width = "100%", height = 22 }) {
  return <div className={styles.skeleton} style={{ width: width, height: height }} aria-hidden="true" />;
}
