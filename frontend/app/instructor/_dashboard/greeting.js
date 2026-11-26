// File: frontend/app/instructor/_dashboard/greeting.js
// Purpose: Builds the dashboard greeting ("Good morning, Noor") and the short date
//          ("Mon 24 Nov") from the user's own clock.
// Screens: GEN-01, ST-02

// Returns "Good morning", "Good afternoon" or "Good evening" for the given time
export function getGreeting(now) {
  const hour = now.getHours();
  if (hour < 12) {
    return "Good morning";
  }
  if (hour < 17) {
    return "Good afternoon";
  }
  return "Good evening";
}

// Returns the date as in the design, e.g. "Mon 24 Nov"
export function getShortDate(now) {
  const weekday = now.toLocaleDateString("en-GB", { weekday: "short" });
  const day = now.getDate();
  const month = now.toLocaleDateString("en-GB", { month: "short" });
  return weekday + " " + day + " " + month;
}
