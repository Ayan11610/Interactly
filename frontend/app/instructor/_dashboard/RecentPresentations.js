// File: frontend/app/instructor/_dashboard/RecentPresentations.js
// Purpose: The "Recent presentations" panel: the three most recently edited presentations
//          as cards (same panel as "Continue editing" on IS-01). With none it shows the
//          shared empty state (ST-11 text).
// Screens: GEN-01, ST-11 (No Presentations Available), IS-22 (delete from a card)

import ContinueEditing from "@/components/presentation/ContinueEditing/ContinueEditing";

// presentations is the list from the backend; onDeleted runs after a card is deleted
export default function RecentPresentations({ presentations, onDeleted }) {
  return <ContinueEditing title="Recent presentations" presentations={presentations} onDeleted={onDeleted} />;
}
