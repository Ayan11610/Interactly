// File: server/services/dashboard/getDashboardSummary.js
// Purpose: Collects the dashboard numbers and lists for one instructor.
//          Recent presentations are real (step 7). The other tables do not exist yet, so
//          those values start at 0 or an empty list. When a later step creates a table, it adds one query file in
//          server/queries/<table>/ and replaces the matching line below. The response
//          shape stays the same, so the frontend does not need to change.
// Screens: GEN-01 (Instructor Main Dashboard)

const getPresentations = require("../presentations/getPresentations");

// How many presentations the "Recent presentations" panel shows
const recentLimit = 3;

// Returns { stats, recentPresentations, upcomingSessions } for the given instructor id
async function getDashboardSummary(instructorId) {
  const stats = {
    // Step 6 (sessions table): live sessions this instructor ran in the current month
    sessionsThisMonth: 0,
    // Step 6 (session_participants table): people who joined this instructor's sessions
    participants: 0,
    // Step 8 (responses table): average share of participants who answered, as a percent
    responseRate: 0,
    // Step 8 (activities run in sessions): activities launched in this instructor's sessions
    activitiesRun: 0,
  };

  // The three most recently edited presentations (the list is newest first)
  const presentations = await getPresentations(instructorId);
  const recentPresentations = presentations.slice(0, recentLimit);

  return {
    stats: stats,
    recentPresentations: recentPresentations,
    // Step 6 (sessions table): the next sessions that have not started yet
    upcomingSessions: [],
  };
}

module.exports = getDashboardSummary;
