// File: server/routes/activities/activityRoutes.js
// Purpose: Maps the activity bank URLs to their controllers. Only instructors can use them,
//          and each instructor only sees their own activities.
// Screens: IS-10, IS-11, IS-12, IS-23

const express = require("express");
const requireAuth = require("../../middleware/requireAuth");
const requireRole = require("../../middleware/requireRole");
const listActivities = require("../../controllers/activities/listActivities");
const createActivity = require("../../controllers/activities/createActivity");
const getActivity = require("../../controllers/activities/getActivity");
const updateActivity = require("../../controllers/activities/updateActivity");
const deleteActivity = require("../../controllers/activities/deleteActivity");

const router = express.Router();

// Every activity route needs a logged-in instructor
router.use(requireAuth, requireRole("instructor"));

// GET /api/activities
router.get("/", listActivities);

// POST /api/activities
router.post("/", createActivity);

// GET /api/activities/:id
router.get("/:id", getActivity);

// PATCH /api/activities/:id
router.patch("/:id", updateActivity);

// DELETE /api/activities/:id
router.delete("/:id", deleteActivity);

module.exports = router;
