// File: server/services/dashboard/getDashboardSummary.js
// Purpose: Collects the dashboard numbers and lists for one instructor.
//          Recent presentations (step 7), sessions this month and the next sessions (step 6)
//          are real. The other tables do not exist yet, so those values start at 0. When a
//          later step creates a table, it adds its query and replaces the matching line
//          below. The response shape stays the same, so the frontend does not need to change.
// Screens: GEN-01 (Instructor Main Dashboard)

const getPresentations = require("../presentations/getPresentations");
const getSessions = require("../sessions/getSessions");

// How many presentations / sessions the two dashboard panels show
const recentLimit = 3;
const upcomingLimit = 3;

// Counts the sessions that started (live, paused or ended) in the current month
function countSessionsThisMonth(sessions) {
  const now = new Date();
  let count = 0;
  for (const session of sessions) {
    const start = new Date(session.startTime);
    const sameMonth = start.getFullYear() === now.getFullYear() && start.getMonth() === now.getMonth();
    if (session.status !== "scheduled" && sameMonth) {
      count = count + 1;
    }
  }
  return count;
}

// Returns the scheduled sessions that start soonest (earliest first)
function pickUpcoming(sessions) {
  const upcoming = [];
  for (const session of sessions) {
    if (session.status === "scheduled") {
      upcoming.push(session);
    }
  }
  upcoming.sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
  return upcoming.slice(0, upcomingLimit);
}

// Returns { stats, recentPresentations, upcomingSessions } for the given instructor id
async function getDashboardSummary(instructorId) {
  const sessions = await getSessions(instructorId);

  const stats = {
    // Sessions this instructor started in the current month
    sessionsThisMonth: countSessionsThisMonth(sessions),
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
    upcomingSessions: pickUpcoming(sessions),
  };
}

module.exports = getDashboardSummary;
