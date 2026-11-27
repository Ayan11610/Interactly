// File: server/routes/sessions/sessionRoutes.js
// Purpose: Maps the session URLs to their controllers. Only instructors can use them, and
//          each instructor only sees their own sessions.
// Screens: SM-01 to SM-09, POP-06, POP-07, POP-08, LC-01 to LC-03

const express = require("express");
const requireAuth = require("../../middleware/requireAuth");
const requireRole = require("../../middleware/requireRole");
const listSessions = require("../../controllers/sessions/listSessions");
const createSession = require("../../controllers/sessions/createSession");
const getSession = require("../../controllers/sessions/getSession");
const updateSession = require("../../controllers/sessions/updateSession");
const startSession = require("../../controllers/sessions/startSession");
const pauseSession = require("../../controllers/sessions/pauseSession");
const resumeSession = require("../../controllers/sessions/resumeSession");
const endSession = require("../../controllers/sessions/endSession");
const getLiveControl = require("../../controllers/sessions/getLiveControl");
const showSlide = require("../../controllers/sessions/showSlide");
const controlActivity = require("../../controllers/liveActivities/controlActivity");
const participantRoutes = require("./participantRoutes");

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

// POST /api/sessions/:id/start, /pause, /resume, /end
router.post("/:id/start", startSession);
router.post("/:id/pause", pauseSession);
router.post("/:id/resume", resumeSession);
router.post("/:id/end", endSession);

// GET /api/sessions/:id/live (control panel and projector)
router.get("/:id/live", getLiveControl);

// PATCH /api/sessions/:id/current-slide
router.patch("/:id/current-slide", showSlide);

// POST /api/sessions/:id/activity/start, /close, /add-time (the activity on screen)
router.post("/:id/activity/start", controlActivity.startActivity);
router.post("/:id/activity/close", controlActivity.closeActivity);
router.post("/:id/activity/add-time", controlActivity.addActivityTime);

// /api/sessions/:id/participants/...
router.use("/:id/participants", participantRoutes);

module.exports = router;
