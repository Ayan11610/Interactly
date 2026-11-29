// File: frontend/app/instructor/help/_help/StartSteps.js
// Purpose: The "Get started" strip of the Help page: four numbered cards, each opening the
//          page that does that step.
// Screens: GEN-05 Help & Support

import Link from "next/link";
import { startSteps } from "./helpTopics";
import styles from "./StartSteps.module.css";

// Shows the four steps
export default function StartSteps() {
  return (
    <section aria-labelledby="start-title">
      <h2 id="start-title" className={styles.sectionTitle}>
        Get started in four steps
      </h2>
      <ol className={styles.steps}>
        {startSteps.map((step) => (
          <li key={step.number}>
            <Link href={step.href} className={styles.step}>
              <span className={styles.stepNumber}>{step.number}</span>
              <span className={styles.stepTitle}>{step.title}</span>
              <span className={styles.stepText}>{step.text}</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
