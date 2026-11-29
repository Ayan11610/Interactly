// File: frontend/app/instructor/presentations/_presentations/PresentationFields.js
// Purpose: The "Presentation" card with the Title and Description fields, shared by the
//          create and edit pages. The design's Course field is left out (owner decision, step 7).
// Source: docs/design/screens/IS-03.html, IS-05.html
// Screens: IS-03 Create Presentation, IS-05 Edit Presentation Details

import Card from "@/components/ui/Card/Card";
import TextField from "@/components/ui/TextField/TextField";
import TextArea from "@/components/ui/TextArea/TextArea";
import styles from "@/styles/page.module.css";

// The same limits as the backend (server/services/presentations/validatePresentation.js)
const maxTitleLength = 120;
const maxDescriptionLength = 500;

// values = { title, description }; onChange(field, text) saves one field; titleError is shown under Title
export default function PresentationFields({ values, onChange, titleError }) {
  return (
    <Card>
      <h3 className={styles.panelTitle}>Presentation</h3>
      <div className={styles.fields}>
        <TextField
          label="Title"
          maxLength={maxTitleLength}
          value={values.title}
          error={titleError}
          onChange={(e) => onChange("title", e.target.value)}
        />
        <TextArea
          label="Description"
          maxLength={maxDescriptionLength}
          value={values.description}
          onChange={(e) => onChange("description", e.target.value)}
        />
      </div>
    </Card>
  );
}
