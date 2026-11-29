// File: frontend/components/ui/StatCard/StatCard.js
// Purpose: The design-system stat card: a coloured swatch, a label, a big number and an
//          optional note (e.g. "+3 vs October").
// Source: docs/design/system/components.d.ts (StatCard), components.css (.ix-stat)
// Screens: GEN-01

import styles from "./StatCard.module.css";

// swatch is a CSS colour (a token variable); delay staggers the fade-in in a row of cards
export default function StatCard({ label, value, note, swatch = "var(--action-primary)", delay = 0 }) {
  return (
    <div className={styles.stat} style={{ animationDelay: delay + "ms" }}>
      <span className={styles.label}>
        <span className={styles.swatch} style={{ background: swatch }} />
        {label}
      </span>
      <span className={styles.value}>{value}</span>
      {note && <span className={styles.note}>{note}</span>}
    </div>
  );
}
