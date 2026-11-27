// File: server/routes/join/joinRoutes.js
// Purpose: Maps the join URLs to their controllers. Participants and guests (Supabase
//          anonymous sign-in) can use them; instructors get 403.
// Screens: SM-13, SM-14, SM-15, SM-17, SM-19 to SM-25

const express = require("express");
const requireAuth = require("../../middleware/requireAuth");
const requireRole = require("../../middleware/requireRole");
const joinSession = require("../../controllers/join/joinSession");
const getLobby = require("../../controllers/join/getLobby");

const router = express.Router();

// Only participants and guests join sessions
router.use(requireAuth, requireRole("participant", "guest"));

// POST /api/join
router.post("/", joinSession);

// GET /api/join/:sessionId
router.get("/:sessionId", getLobby);

module.exports = router;
