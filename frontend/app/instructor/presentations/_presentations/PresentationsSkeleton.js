// File: frontend/app/instructor/presentations/_presentations/PresentationsSkeleton.js
// Purpose: Loading boxes for the presentation pages while the list loads.
// Source: docs/design/screens/ST-02.html (same loading style as the dashboard)
// Screens: IS-01, IS-02 (loading)

import Skeleton from "@/components/ui/Skeleton/Skeleton";
import styles from "@/styles/page.module.css";

// cards is how many card-sized boxes to show
export default function PresentationsSkeleton({ cards = 3 }) {
  const boxes = [];
  for (let index = 0; index < cards; index++) {
    boxes.push(<Skeleton key={index} height={230} />);
  }
  return (
    <div className={styles.grid} role="status" aria-label="Loading presentations">
      {boxes}
    </div>
  );
}
