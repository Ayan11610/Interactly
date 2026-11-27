// File: frontend/app/instructor/activity-bank/_activities/TypePicker.js
// Purpose: The "Pick a type" card: twelve type tiles with their colour square. Types that are
//          not in phase 1 are greyed out with "Coming soon".
// Source: docs/design/screens/IS-12.html ("Pick a type")
// Screens: IS-12 Create Activity

import Card from "@/components/Card/Card";
import { typeChoices } from "./typeChoices";
import shared from "../../presentations/_presentations/Presentations.module.css";
import styles from "./Activities.module.css";

// value is the picked type; onChange(type) picks another
export default function TypePicker({ value, onChange }) {
  return (
    <Card>
      <h3 className={shared.panelTitle}>Pick a type</h3>
      <div className={styles.types}>
        {typeChoices.map((choice) => (
          <button
            key={choice.value}
            type="button"
            className={styles.type}
            aria-pressed={value === choice.value}
            disabled={!choice.ready}
            onClick={() => onChange(choice.value)}
          >
            <span className={styles.swatch} style={{ background: choice.swatch }} />
            {choice.label}
            {!choice.ready && <span className={styles.soon}>Coming soon</span>}
          </button>
        ))}
      </div>
    </Card>
  );
}
