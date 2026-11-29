// File: frontend/services/dashboardService.js
// Purpose: Calls our backend's dashboard route with plain fetch.
//          GET /api/dashboard/summary gives the numbers and lists for the dashboard.
// Screens: GEN-01 (Instructor Main Dashboard)

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

// Returns { stats, recentPresentations, upcomingSessions }.
// Throws an Error with a readable message if the request fails.
export async function fetchDashboardSummary(accessToken) {
  let response;
  try {
    response = await fetch(apiUrl + "/api/dashboard/summary", {
      headers: { Authorization: "Bearer " + accessToken },
    });
  } catch (err) {
    const unreachable = new Error("We couldn't reach the server. Check your connection and try again.");
    unreachable.status = 0;
    throw unreachable;
  }

  let body = {};
  try {
    body = await response.json();
  } catch (err) {
    body = {};
  }

  if (!response.ok) {
    const error = new Error(body.error || "The dashboard didn't load.");
    error.status = response.status;
    throw error;
  }
  return body;
}
