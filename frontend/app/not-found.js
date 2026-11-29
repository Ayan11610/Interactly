// File: frontend/app/not-found.js
// Purpose: The page Next.js shows for any address that does not exist (404).
//          The design's "Search" button is left out: there is no search in this phase.
// Source: docs/design/screens/ERR-01.html
// Screens: ERR-01 404 Page Not Found

import ErrorPage from "@/components/feedback/ErrorPage/ErrorPage";
import HomeButton from "@/components/feedback/ErrorPage/HomeButton";

export const metadata = {
  title: "Page not found · Interactly",
};

// Shows ERR-01
export default function NotFound() {
  return (
    <ErrorPage
      screenId="ERR-01"
      drawing="map"
      title="This page skipped class"
      text="The link may be old, or the page has moved."
      handNote="even the map is upside down"
    >
      <HomeButton />
    </ErrorPage>
  );
}
