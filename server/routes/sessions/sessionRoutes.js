// File: server/routes/sessions/sessionRoutes.js
// Purpose: Maps the session URLs to their controllers. Only instructors can use them, and
//          each instructor only sees their own sessions.
// Screens: SM-01 to SM-07

const express = require("express");
const requireAuth = require("../../middleware/requireAuth");
const requireRole = require("../../middleware/requireRole");
const listSessions = require("../../controllers/sessions/listSessions");
const createSession = require("../../controllers/sessions/createSession");
const getSession = require("../../controllers/sessions/getSession");
const updateSession = require("../../controllers/sessions/updateSession");

const router = express.Router();

// Every session route needs a logged-in instructor
router.use(requireAuth, requireRole("instructor"));

// GET /api/sessions
router.get("/", listSessions);

// POST /api/sessions
router.post("/", createSession);

// GET /api/sessions/:id
router.get("/:id", getSession);

// PATCH /api/sessions/:id
router.patch("/:id", updateSession);

module.exports = router;
