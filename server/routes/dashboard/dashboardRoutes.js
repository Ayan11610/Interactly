// File: server/routes/dashboard/dashboardRoutes.js
// Purpose: Maps the dashboard URLs to their controllers. Instructors only.
// Screens: GEN-01 (Instructor Main Dashboard)

const express = require("express");
const requireAuth = require("../../middleware/requireAuth");
const requireRole = require("../../middleware/requireRole");
const getDashboardSummary = require("../../controllers/dashboard/getDashboardSummary");

const router = express.Router();

// GET /api/dashboard/summary
router.get("/summary", requireAuth, requireRole("instructor"), getDashboardSummary);

module.exports = router;
