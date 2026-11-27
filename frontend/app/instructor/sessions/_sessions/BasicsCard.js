// File: frontend/app/instructor/sessions/_sessions/BasicsCard.js
// Purpose: The "Basics" card: which presentation to run, and the date and start time.
//          The session is shown by its presentation's title, so the design's "Session name"
//          and "Course" fields are left out (owner decisions, step 6).
// Source: docs/design/screens/SM-02.html ("Basics")
// Screens: SM-02 Create Session, SM-03 Edit Session Details

import Link from "next/link";
import Card from "@/components/Card/Card";
import Select from "@/components/Select/Select";
import TextField from "@/components/TextField/TextField";
import shared from "../../presentations/_presentations/Presentations.module.css";
import styles from "./Sessions.module.css";

// presentations is the instructor's list; values = { presentationId, date, time }; errors likewise
export default function BasicsCard({ presentations, values, onChange, errors }) {
  const options = [{ value: "", label: "Choose a presentation" }];
  for (const presentation of presentations) {
    options.push({ value: String(presentation.id), label: presentation.title });
  }

  return (
    <Card>
      <h3 className={shared.panelTitle}>Basics</h3>
      <div className={shared.fields}>
        {presentations.length === 0 && (
          <p className={shared.noMatch}>
            You need a presentation first. <Link href="/instructor/presentations/new">Create a presentation</Link>
          </p>
        )}
        <Select
          label="Presentation"
          options={options}
          value={values.presentationId}
          error={errors.presentationId}
          onChange={(e) => onChange("presentationId", e.target.value)}
        />
        <div className={styles.twoFields}>
          <TextField
            label="Date"
            type="date"
            value={values.date}
            error={errors.date}
            onChange={(e) => onChange("date", e.target.value)}
          />
          <TextField
            label="Start time"
            type="time"
            value={values.time}
            error={errors.time}
            onChange={(e) => onChange("time", e.target.value)}
          />
        </div>
      </div>
    </Card>
  );
}
