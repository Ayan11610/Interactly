// File: frontend/components/ui/PageHeader/PageHeader.js
// Purpose: The top of every app page: a small screen code and eyebrow text, the page
//          title, and the page's buttons on the right.
// Source: docs/design/system/components.d.ts (PageHeaderProps), components.css (.ix-page-header)
// Screens: GEN-01, GEN-09, GEN-10, GEN-11 and every instructor page

import styles from "./PageHeader.module.css";

// screenId e.g. "GEN-01"; eyebrow e.g. "Mon 24 Nov"; actions are buttons shown on the right
export default function PageHeader({ title, screenId, eyebrow, actions }) {
  return (
    <div className={styles.header}>
      <div className={styles.titles}>
        {(screenId || eyebrow) && (
          <span className={styles.eyebrow}>
            {screenId && <span className={styles.screenId}>{screenId}</span>}
            {eyebrow && <span className={styles.eyebrowText}>{eyebrow}</span>}
          </span>
        )}
        <h1 className={styles.title}>{title}</h1>
      </div>
      {actions && <div className={styles.actions}>{actions}</div>}
    </div>
  );
}
