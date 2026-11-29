// File: frontend/components/presentation/ContinueEditing/ContinueEditing.js
// Purpose: The "Continue editing" panel: the three most recently edited presentations.
//          With no presentations it shows the shared empty state with the ST-11 text.
//          Also used for "Recent presentations" on the dashboard (GEN-01).
// Source: docs/design/screens/IS-01.html, GEN-01.html, ST-11.html
// Screens: IS-01, GEN-01, ST-11 (No Presentations Available)

import Link from "next/link";
import Card from "@/components/ui/Card/Card";
import EmptyState from "@/components/feedback/EmptyState/EmptyState";
import PresentationGrid from "../PresentationGrid/PresentationGrid";
import styles from "@/styles/page.module.css";

const shownCount = 3;

// title is the panel heading; presentations is newest first; onDeleted runs after a delete
export default function ContinueEditing({ title, presentations, onDeleted }) {
  return (
    <Card className={styles.panel}>
      <div className={styles.panelHead}>
        <h3 className={styles.panelTitle}>{title}</h3>
        <Link href="/instructor/presentations/library" className={styles.panelLink}>
          Library
        </Link>
      </div>
      {presentations.length === 0 && (
        <EmptyState
          compact
          title="No presentations yet"
          text="Start with a blank deck or upload your slides."
          actionLabel="Create presentation"
          actionHref="/instructor/presentations/new"
        />
      )}
      {presentations.length > 0 && (
        <PresentationGrid presentations={presentations.slice(0, shownCount)} onDeleted={onDeleted} />
      )}
    </Card>
  );
}
