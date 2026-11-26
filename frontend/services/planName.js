// File: frontend/services/planName.js
// Purpose: Gives the name of the plan the instructor is on, e.g. "Free".
//          Subscriptions are not built yet (later phase), so everyone is on Free for now.
//          When they are, only this helper changes: it will read the plan from the profile.
// Screens: GEN-01 and every instructor page (SideNav user card)

// Returns the plan name shown in the app. Uses the same name as the Pricing page (PUB-02).
// profile is not read yet; it is the place the plan will come from later.
export function getPlanName(profile) {
  return "Free";
}
