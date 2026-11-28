// File: server/routes/join/joinRoutes.js
// Purpose: Maps the join URLs to their controllers. Participants and guests (Supabase
//          anonymous sign-in) can use them; instructors get 403.
// Screens: SM-13, SM-14, SM-15, SM-17, SM-19 to SM-25, POL-05 to POL-08, TF-05 to TF-08,
//          QZ-05 to QZ-08, CAS-02

const express = require("express");
const requireAuth = require("../../middleware/requireAuth");
const requireRole = require("../../middleware/requireRole");
const joinSession = require("../../controllers/join/joinSession");
const getLobby = require("../../controllers/join/getLobby");
const getMyActivity = require("../../controllers/liveActivities/getMyActivity");
const submitResponse = require("../../controllers/liveActivities/submitResponse");
const getRecap = require("../../controllers/liveActivities/getRecap");

const router = express.Router();

// Only participants and guests join sessions
router.use(requireAuth, requireRole("participant", "guest"));

// POST /api/join
router.post("/", joinSession);

// GET /api/join/:sessionId
router.get("/:sessionId", getLobby);

// GET /api/join/:sessionId/activity (the activity on screen)
router.get("/:sessionId/activity", getMyActivity);

// POST /api/join/:sessionId/responses (send an answer)
router.post("/:sessionId/responses", submitResponse);

// GET /api/join/:sessionId/recap (the participant's results for the whole session)
router.get("/:sessionId/recap", getRecap);

module.exports = router;
