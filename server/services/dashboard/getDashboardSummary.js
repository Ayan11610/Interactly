// File: server/services/dashboard/getDashboardSummary.js
// Purpose: Collects the dashboard numbers and lists for one instructor.
//          The tables these come from do not exist yet, so every value starts at 0 or an
//          empty list. When a later step creates a table, it adds one query file in
//          server/queries/<table>/ and replaces the matching line below. The response
//          shape stays the same, so the frontend does not need to change.
// Screens: GEN-01 (Instructor Main Dashboard)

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

  return {
    stats: stats,
    // Step 7 (presentations table): the three most recently edited presentations
    recentPresentations: [],
    // Step 6 (sessions table): the next sessions that have not started yet
    upcomingSessions: [],
  };
}

module.exports = getDashboardSummary;
