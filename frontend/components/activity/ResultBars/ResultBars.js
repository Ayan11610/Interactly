// File: frontend/components/activity/ResultBars/ResultBars.js
// Purpose: The bar chart of answers: one coloured bar per option (A yellow, B peach, C mint,
//          D green, then again), its share of the votes on top and its label underneath.
//          Text uses the theme tokens, so it works on the light page and the dark projector.
// Source: docs/design/screens/QZ-03.html, POL-03.html (bar chart)
// Screens: POL-03, TF-03, QZ-03 (and the live results screens)

import styles from "./ResultBars.module.css";

const colours = [styles.a, styles.b, styles.c, styles.d];

// Returns the share of total as a whole percent ("0%" when nobody answered)
function percent(count, total) {
  if (total === 0) {
    return 0;
  }
  return Math.round((count / total) * 100);
}

// bars is [{ label, count }]; showCounts writes the counts instead of percents;
// height is the chart's height (bigger on the projector)
export default function ResultBars({ bars, showCounts = false, height = 160 }) {
  let total = 0;
  for (const bar of bars) {
    total = total + bar.count;
  }

  return (
    <div className={styles.chart} role="img" aria-label={"Bar chart: " + bars.map((bar) => bar.label + " " + bar.count).join(", ")}>
      <div className={styles.plot} style={{ height: height }}>
        {bars.map((bar, index) => {
          const share = percent(bar.count, total);
          return (
            <div key={index} className={styles.column}>
              <span className={styles.value}>{showCounts ? bar.count : share + "%"}</span>
              <div className={styles.bar + " " + colours[index % 4]} style={{ height: share + "%" }} />
            </div>
          );
        })}
      </div>
      <div className={styles.labels}>
        {bars.map((bar, index) => (
          <span key={index} className={styles.label}>
            {bar.label}
          </span>
        ))}
      </div>
    </div>
  );
}
