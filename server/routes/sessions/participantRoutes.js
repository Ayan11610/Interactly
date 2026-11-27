// File: server/routes/sessions/participantRoutes.js
// Purpose: Maps the participant URLs (inside one session) to their controllers. Mounted by
//          sessionRoutes.js, which already checks for a logged-in instructor.
// Screens: SM-09 (Session Participants), POP-09

const express = require("express");
const listParticipants = require("../../controllers/participants/listParticipants");
const admitParticipant = require("../../controllers/participants/admitParticipant");
const removeParticipant = require("../../controllers/participants/removeParticipant");

// mergeParams lets these routes read :id (the session id) from the parent URL
const router = express.Router({ mergeParams: true });

// GET /api/sessions/:id/participants
router.get("/", listParticipants);

// POST /api/sessions/:id/participants/:participantId/admit
router.post("/:participantId/admit", admitParticipant);

// POST /api/sessions/:id/participants/:participantId/remove
router.post("/:participantId/remove", removeParticipant);

module.exports = router;
