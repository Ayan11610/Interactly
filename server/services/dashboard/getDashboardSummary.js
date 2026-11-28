// File: server/services/dashboard/getDashboardSummary.js
// Purpose: Collects the dashboard numbers and lists for one instructor: sessions this month,
//          participants, average response rate and activities run, the recent presentations
//          and the next sessions.
// Screens: GEN-01 (Instructor Main Dashboard)

const getPresentations = require("../presentations/getPresentations");
const getSessions = require("../sessions/getSessions");
const countParticipation = require("../../queries/dashboard/countParticipation");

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
  const participation = await countParticipation(instructorId);

  const stats = {
    // Sessions this instructor started in the current month
    sessionsThisMonth: countSessionsThisMonth(sessions),
    // People let into this instructor's sessions
    participants: participation.participants,
    // Average share of a session's people who answered an activity, as a percent
    responseRate: participation.responseRate,
    // Activities that got answers in this instructor's sessions
    activitiesRun: participation.activitiesRun,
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
