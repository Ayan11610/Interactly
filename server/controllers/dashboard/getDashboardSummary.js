// File: server/controllers/dashboard/getDashboardSummary.js
// Purpose: Sends the numbers and lists shown on the instructor dashboard.
// Screens: GEN-01 (Instructor Main Dashboard)

const buildDashboardSummary = require("../../services/dashboard/getDashboardSummary");

// GET /api/dashboard/summary -> 200 { stats, recentPresentations, upcomingSessions }
async function getDashboardSummary(req, res, next) {
  try {
    const summary = await buildDashboardSummary(req.user.id);
    res.json(summary);
  } catch (err) {
    next(err);
  }
}

module.exports = getDashboardSummary;
