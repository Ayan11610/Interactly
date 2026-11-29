// File: frontend/app/instructor/presentations/_presentations/CreateButton.js
// Purpose: The yellow "Create presentation" button in the page header.
// Source: docs/design/screens/IS-01.html, IS-02.html
// Screens: IS-01, IS-02

import Button from "@/components/ui/Button/Button";

// Opens the Create Presentation page (IS-03)
export default function CreateButton() {
  return (
    <Button href="/instructor/presentations/new" variant="primary" size="md" icon="plus">
      Create presentation
    </Button>
  );
}
